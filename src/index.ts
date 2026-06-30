import readline from 'node:readline';
import EcommerceAgent from './EcommerceAgent';
import { ChatMessage } from './types';
import dotenv from 'dotenv';


dotenv.config();

const agent = new EcommerceAgent();
const rl = readline.createInterface({input:process.stdin,output:process.stdout});

let history: ChatMessage[] = [];
function prompt(){
    rl.question("You:",async(input:string)=>{
        if(input.toLowerCase()==="exit"){
            console.log("Thank you for using the Ecommerce Support Agent! Goodbye!");
            rl.close();
            process.exit(0);
        }
        const result = await agent.chat(input,history);
        history = result.messages;
        console.log("Agent: ",result.reply + "\n");
        prompt();
    })
}
prompt();