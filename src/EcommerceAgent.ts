import Anthropic from "@anthropic-ai/sdk";
import { ChatMessage, ChatResult, ToolDef } from "./types";
import { tools } from "./tools";
const SYSTEM_PROMPT =
    "You are a helpful ecommerce support assistant. Use the available tools to answer " +
    "questions about products, orders, and return policy. Be concise and friendly.";

export default class EcommerceAgent {
    constructor(
        private client: Anthropic = new Anthropic(),
        private toolSet: ToolDef[] = tools,
        private readonly model: string = "claude-sonnet-4-6",

    ) {

    }

    async chat(userMessage: string, history: ChatMessage[]) {
        const messages: ChatMessage[] = [...history, { role: "user", content: userMessage }]

        while (true) {
            const response = await this.client.messages.create({
                model: this.model,
                max_tokens: 1024,
                system: SYSTEM_PROMPT,
                messages: messages,
                tools: this.toolSet,
            })

            const toolCalls = response.content.filter((block) => block.type === "tool_use");

            if (toolCalls.length === 0) {
                const text = response.content.find((block) => block.type === "text")?.text;
                return { reply: text, messages: messages }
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