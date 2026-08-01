import Anthropic from "@anthropic-ai/sdk";
import { ChatMessage, ChatResult, ToolDef } from "./types";
import { tools } from "./tools";
import UserPreferenceStore from "./memory/UserPreferenceStore";
const SYSTEM_PROMPT =
    "You are a helpful ecommerce support assistant. Use the available tools to answer " +
    "questions about products, orders, and return policy. Be concise and friendly.";

const USER_ID = "NIKHIL";

export default class EcommerceAgent {
    constructor(
        private client: Anthropic = new Anthropic(),
        private toolSet: ToolDef[] = tools,
        private readonly model: string = "claude-sonnet-4-6",

    ) {

    }

    private buildSystemPrompt(userId: string) {
        const facts = UserPreferenceStore.getUserMemory(userId)?.facts ?? [];

        const memorySection = facts.length ? `CURRENT USER FACTS (comma separated): \n ${facts.join(", ")}`
            : "No Information known to this user yet.";


        const memoryInstruction = `
        MEMORY INSTRUCTIONS:
        If the user shares anything personal for e.g. name, preference, dislike, budget, or opinion, then share output on updated facts list
        at the end of your response:

        <memory_update>fact1, fact2, fact3</memory_update>

        Rules:
        - Include ALL existing facts plus any new ones
        - Resolve contradictions and keep latest facts only
        - Remove Duplicates
        - Plain english, comma separated
        - One <memory_update> block only
        - Only output this if something genuinely changed
        - User never sees this tag
        `;

        return `${SYSTEM_PROMPT}\n\n${memorySection}\n\n${memoryInstruction}`;

    }

    async chat(userMessage: string, history: ChatMessage[]) {
        const messages: ChatMessage[] = [...history, { role: "user", content: userMessage }]

        while (true) {
            const response = await this.client.messages.create({
                model: this.model,
                max_tokens: 1024,
                system: this.buildSystemPrompt(USER_ID),
                messages: messages,
                tools: this.toolSet,
            })

            const toolCalls = response.content.filter((block) => block.type === "tool_use");

            if (toolCalls.length === 0) {
                const text = response.content.find((block) => block.type === "text")?.text;
                messages.push({ role: "assistant", content: text })

                const rawReply = text?.trim();

                [...rawReply!.matchAll(/<memory_update>([\s\S]*?)<\/memory_update>/g)].forEach((match)=>{
                    const facts = match[1]
                    .trim()
                    .split(",")
                    .map(fact => fact.trim());

                if (facts.length > 0) {
                    UserPreferenceStore.addFacts(USER_ID, facts);
                }
                
                })

                const cleanReply = rawReply?.replace(/<memory_update>([\s\S]*?)<\/memory_update>/g, "");
                return { reply: cleanReply, messages: messages }
            }


            messages.push({ role: "assistant", content: response.content })
            messages.push({ role: "user", content: await this.runTools(toolCalls) })


        }

    }

    private async runTool(call: Anthropic.ToolUseBlock) {
        try {
            const tool = this.toolSet.find(t => t.name === call.name);
            if (!tool) {
                throw new Error(`Tool ${call.name} not found`);
            }
            const input = call.input;
            const result = await tool.execute(input);
            return { type: "tool_result", content: JSON.stringify(result), tool_use_id: call.id }

        } catch (error) {
            console.log(`Error running tool ${call.name}:`, error);
            return { type: "tool_result", content: JSON.stringify({ error }), tool_use_id: call.id }
        }

    }


    private runTools(toolCalls: Anthropic.ToolUseBlock[]) {
        return Promise.all(toolCalls.map(call => this.runTool(call)));

    }
}