"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
const EcommerceAgent_1 = __importDefault(require("./EcommerceAgent"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const agent = new EcommerceAgent_1.default();
const rl = node_readline_1.default.createInterface({ input: process.stdin, output: process.stdout });
let history = [];
function prompt() {
    rl.question("You:", async (input) => {
        if (input.toLowerCase() === "exit") {
            console.log("Thank you for using the Ecommerce Support Agent! Goodbye!");
            rl.close();
            process.exit(0);
        }
        const result = await agent.chat(input, history);
        history = result.messages;
        console.log("Agent: ", result.reply + "\n");
        prompt();
    });
}
prompt();
//# sourceMappingURL=index.js.map