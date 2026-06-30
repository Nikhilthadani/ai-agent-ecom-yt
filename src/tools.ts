import { orders, products, RETURN_POLICY, tickets } from "./data";
import { ToolDef } from "./types";

export const tools: ToolDef[] = [
    {
        name: "search_products",
        description: "Search for products in the database or by category",
        input_schema: {
            type: "object",
            properties: {
                query: {
                    type: "string",
                    description: "Search term e.g. earbuds smartphone etc."
                },

            },
            required: ["query"]
        },
        execute: async ({ query }: { query: string }) => {
            console.log(`Searching for products matching: ${query}`);
            query = query.toLowerCase();
            const matchingProducts = products.filter(product => product.title.toLowerCase().includes(query) || product.category.toLowerCase().includes(query));
            return matchingProducts.length ? matchingProducts : { message: "No products found matching the query" }

        }
    },
    {
        name:"get_order_status",
        description:"Get the status of an order by order ID",
        input_schema:{
            type:"object",
            properties:{
                orderId:{type:"string",description:"The ID of the order"}
            },
            required:["orderId"]
        },
        execute: async ({ orderId }: { orderId: string }) => {
            console.log(`Getting status for order: ${orderId}`);
            const order = orders.find(order => order.orderId === orderId);
            return order ? order : { message: "Order not found" }
        }
    },
    {
        name:"get_return_policy",
        description:"Get the return policy for the store",
        input_schema:{
            type:"object",
            properties:{},
            required:[]
        },
        execute: async () => {
            return RETURN_POLICY;
        }
    },
    {
        name:"create_support_ticket",
        description:"Create a support ticket for a customer like return, exchange, etc.",
        input_schema:{
            type:"object",
            properties:{
                orderId:{type:"string",description:"The ID of the order"},
                type:{
                    type:"string",
                    description:"The type of support ticket",
                    enum:["RETURN","EXCHANGE","OTHER","COMPLAINT"]
                },
                reason:{
                    type:"string",
                    description:"The reason for the support ticket like wrong size, defective product, etc."
                },
               
            }
        },
        execute: async({orderId, type, reason}:{orderId:string, type:string, reason:string}) => {
            console.log(`Creating support ticket for order: ${orderId} with type: ${type} and reason: ${reason}`);
            const ticket = {
                ticketId: `TKT${Date.now().toString()}`,
                orderId,
                type,
                reason,
                status:"OPEN",
                createdAt:new Date().toISOString()
            }
            tickets.push(ticket);
            return {message:"Support ticket created successfully", ticketId:ticket.ticketId};

        }
    }

]