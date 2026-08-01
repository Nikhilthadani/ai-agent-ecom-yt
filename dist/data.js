"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tickets = exports.RETURN_POLICY = exports.orders = exports.products = void 0;
const products = [
    { id: "p1", title: "Wireless Earbuds Pro", price: 2499, inStock: true, category: "electronics" },
    { id: "p2", title: "Cotton Crew T-Shirt", price: 599, inStock: true, category: "apparel" },
    { id: "p3", title: "Stainless Steel Bottle", price: 899, inStock: false, category: "home" },
    { id: "p4", title: "Bluetooth Speaker Mini", price: 1799, inStock: true, category: "electronics" },
    { id: "p5", title: "Runnqing Shoes", price: 3299, inStock: true, category: "apparel" },
];
exports.products = products;
const orders = [
    { orderId: "ORD123", status: "shipped", eta: "2026-06-25", items: ["Wireless Earbuds Pro"] },
    { orderId: "ORD456", status: "delivered", eta: "2026-06-15", items: ["Cotton Crew T-Shirt"] },
];
exports.orders = orders;
const RETURN_POLICY = "Items can be returned within 7 days of delivery if unused and in original packaging. " +
    "Refunds are processed in 3-5 business days to the original payment method.";
exports.RETURN_POLICY = RETURN_POLICY;
const tickets = [
    {
        ticketId: "TKT1001",
        orderId: "ORD456",
        type: "RETURN",
        status: "OPEN",
        reason: "Wrong size",
        createdAt: "2026-06-18"
    }
];
exports.tickets = tickets;
//# sourceMappingURL=data.js.map