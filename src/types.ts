import Anthropic from "@anthropic-ai/sdk"
import { TextBlock } from "@anthropic-ai/sdk/resources"

export type ToolDef = {
    name:string
    description:string
    input_schema: Anthropic.Tool.InputSchema
    execute: (input: any) => Promise<any>
}

export type ChatMessage = {
    role: "user" | "assistant",
    content: any
}

export type ChatResult = {
    reply:string;
    messages:ChatMessage[]
}