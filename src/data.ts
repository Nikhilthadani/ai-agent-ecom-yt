const products = [
    { id: "p1", title: "Wireless Earbuds Pro", price: 2499, inStock: true, category: "electronics" },
    { id: "p2", title: "Cotton Crew T-Shirt", price: 599, inStock: true, category: "apparel" },
    { id: "p3", title: "Stainless Steel Bottle", price: 899, inStock: false, category: "home" },
    { id: "p4", title: "Bluetooth Speaker Mini", price: 1799, inStock: true, category: "electronics" },
    { id: "p5", title: "Runnqing Shoes", price: 3299, inStock: true, category: "apparel" },
    { id: "p6", title: "Samsung Watch", price: 3299, inStock: true, category: "electronics" },
    {id: "p7", title: "Apple Watch", price: 4999, inStock: true, category: "electronics" },
    {id:"p8", title: "Samsung Galaxy S26 Ultra", price: 99999, inStock: true, category: "electronics" },
    {id:"p9", title: "Apple iPhone 17 Pro Max", price: 129999, inStock: true, category: "electronics" },

];
const orders = [
    { orderId: "ORD123", status: "shipped", eta: "2026-06-25", items: ["Wireless Earbuds Pro"] },
    { orderId: "ORD456", status: "delivered", eta: "2026-06-15", items: ["Cotton Crew T-Shirt"] },
];

const RETURN_POLICY =
    "Items can be returned within 7 days of delivery if unused and in original packaging. " +
    "Refunds are processed in 3-5 business days to the original payment method.";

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

export { products, orders, RETURN_POLICY, tickets };