"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tools = void 0;
const data_1 = require("./data");
exports.tools = [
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
        execute: async ({ query }) => {
            console.log(`Searching for products matching: ${query}`);
            query = query.toLowerCase();
            const matchingProducts = data_1.products.filter(product => product.title.toLowerCase().includes(query) || product.category.toLowerCase().includes(query));
            return matchingProducts.length ? matchingProducts : { message: "No products found matching the query" };
        }
    },
    {
        name: "get_order_status",
        description: "Get the status of an order by order ID",
        input_schema: {
            type: "object",
            properties: {
                orderId: { type: "string", description: "The ID of the order" }
            },
            required: ["orderId"]
        },
        execute: async ({ orderId }) => {
            console.log(`Getting status for order: ${orderId}`);
            const order = data_1.orders.find(order => order.orderId === orderId);
            return order ? order : { message: "Order not found" };
        }
    },
    {
        name: "get_return_policy",
        description: "Get the return policy for the store",
        input_schema: {
            type: "object",
            properties: {},
            required: []
        },
        execute: async () => {
            return data_1.RETURN_POLICY;
        }
    },
    {
        name: "create_support_ticket",
        description: "Create a support ticket for a customer like return, exchange, etc.",
        input_schema: {
            type: "object",
            properties: {
                orderId: { type: "string", description: "The ID of the order" },
                type: {
                    type: "string",
                    description: "The type of support ticket",
                    enum: ["RETURN", "EXCHANGE", "OTHER", "COMPLAINT"]
                },
                reason: {
                    type: "string",
                    description: "The reason for the support ticket like wrong size, defective product, etc."
                },
            }
        },
        execute: async ({ orderId, type, reason }) => {
            console.log(`Creating support ticket for order: ${orderId} with type: ${type} and reason: ${reason}`);
            const ticket = {
                ticketId: `TKT${Date.now().toString()}`,
                orderId,
                type,
                reason,
                status: "OPEN",
                createdAt: new Date().toISOString()
            };
            data_1.tickets.push(ticket);
            return { message: "Support ticket created successfully", ticketId: ticket.ticketId };
        }
    }
];
//# sourceMappingURL=tools.js.map