"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sdk_1 = __importDefault(require("@anthropic-ai/sdk"));
const tools_1 = require("./tools");
const SYSTEM_PROMPT = "You are a helpful ecommerce support assistant. Use the available tools to answer " +
    "questions about products, orders, and return policy. Be concise and friendly.";
class EcommerceAgent {
    constructor(client = new sdk_1.default(), toolSet = tools_1.tools, model = "claude-sonnet-4-6") {
        this.client = client;
        this.toolSet = toolSet;
        this.model = model;
    }
    async chat(userMessage, history) {
        const messages = [...history, { role: "user", content: userMessage }];
        while (true) {
            const response = await this.client.messages.create({
                model: this.model,
                max_tokens: 1024,
                system: SYSTEM_PROMPT,
                messages: messages,
                tools: this.toolSet,
            });
            const toolCalls = response.content.filter((block) => block.type === "tool_use");
            if (toolCalls.length === 0) {
                const text = response.content.find((block) => block.type === "text")?.text;
                return { reply: text, messages: messages };
            }
            messages.push({ role: "assistant", content: response.content });
            messages.push({ role: "user", content: await this.runTools(toolCalls) });
        }
    }
    async runTool(call) {
        try {
            const tool = this.toolSet.find(t => t.name === call.name);
            if (!tool) {
                throw new Error(`Tool ${call.name} not found`);
            }
            const input = call.input;
            const result = await tool.execute(input);
            return { type: "tool_result", content: JSON.stringify(result), tool_use_id: call.id };
        }
        catch (error) {
            console.log(`Error running tool ${call.name}:`, error);
            return { type: "tool_result", content: JSON.stringify({ error }), tool_use_id: call.id };
        }
    }
    runTools(toolCalls) {
        return Promise.all(toolCalls.map(call => this.runTool(call)));
    }
}
exports.default = EcommerceAgent;
//# sourceMappingURL=EcommerceAgent.js.map