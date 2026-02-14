const express = require('express');
const app = express();

// This allows your API to read JSON data sent from React
app.use(express.json());

// MOCK DATA (Think of this as your temporary database)
let orders = [
    { id: 1, item: "Pizza", status: "Pending" },
    { id: 2, item: "Burger", status: "Shipped" }
];

// --- THE THREE APIs FROM YOUR PHOTO ---

// 1. GET ALL ORDERS (GET /api/orders)
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// 2. GET SINGLE ORDER BY ID (GET /api/orders/:id)
app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (!order) return res.status(404).send('Order not found');
    res.json(order);
});

// 3. UPDATE ORDER STATUS (PUT /api/orders/:id)
app.put('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (!order) return res.status(404).send('Order not found');
    
    order.status = req.body.status || "Updated";
    res.json({ message: "Order updated!", order });
});
// 4. DELETE ORDER (DELETE /api/orders/:id)
app.delete('/api/orders/:id', (req, res) => {
    const orderIndex = orders.findIndex(o => o.id === parseInt(req.params.id));
    
    if (orderIndex === -1) return res.status(404).send('Order not found');

    // Remove the order from the array
    const deletedOrder = orders.splice(orderIndex, 1);
    
    res.json({ message: "Order deleted successfully", deletedOrder });
});
// Start the server on Port 5000
app.listen(5000, () => {
    console.log('Backend running on http://localhost:5000');
});