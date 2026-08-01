import readline from 'node:readline';
import EcommerceAgent from './EcommerceAgent';
import { ChatMessage } from './types';
import dotenv from 'dotenv';
import { ConversationStore } from './memory/ConversationStore';

dotenv.config();

const DEFAULT_SESSION_ID = "USER_4";
const sessionId = process.argv[2] || DEFAULT_SESSION_ID;


function loadHistory(){
    const history = ConversationStore.getMessages(sessionId)
    return history as ChatMessage[] || [];
}

const agent = new EcommerceAgent();
const rl = readline.createInterface({input:process.stdin,output:process.stdout});

let history: ChatMessage[] = loadHistory();
function prompt(){
    rl.question("You:",async(input:string)=>{
        if(input.toLowerCase()==="exit"){
            console.log("Thank you for using the Ecommerce Support Agent! Goodbye!");
            rl.close();
            process.exit(0);
        }
        const result = await agent.chat(input,history);
        history = result.messages;
        ConversationStore.saveMessages(sessionId, history)
        console.log("Agent: ",result.reply + "\n");
        prompt();
    })
}
prompt();