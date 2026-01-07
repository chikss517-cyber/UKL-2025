import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getOrders = async (req, res) => {
    try {
        const orders = await prisma.orderDetail.findMany();
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const getOrder = async (req, res) => {
    const { id } = req.params;
    try {
        const orders = await prisma.orderDetail.findMany({
            where: { orderId: parseInt(id) }
        });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const addOrder = async (req, res) => {
    const { orderId, coffeeId, quantity, price } = req.body;

    if (!orderId || !coffeeId || !quantity || !price)
        return res.status(400).json({ message: "Order ID, Coffee ID, quantity, and price are required" });

    try {
        const newOrder = await prisma.orderDetail.create({
            data: {
                orderId: parseInt(orderId),   
                coffeeId: parseInt(coffeeId),
                quantity: parseInt(quantity),
                price: parseFloat(price),
            },
        });

        res.status(201).json({ message: 'Order added successfully', order: newOrder });

    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const updateOrder = async (req, res) => {
    const { id } = req.params;
    const { orderId, coffeeId, quantity, price } = req.body;

    if (!orderId || !coffeeId || !quantity || !price)
        return res.status(400).json({ message: "Order ID, Coffee ID, quantity, and price are required" });

    try {
        const updatedOrder = await prisma.orderDetail.update({
            where: { id: parseInt(id) },
            data: {
                orderId: parseInt(orderId),   
                coffeeId: parseInt(coffeeId),
                quantity: parseInt(quantity),
                price: parseFloat(price),
            },
        });

        res.status(200).json({ message: 'Order updated successfully', order: updatedOrder });

    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const deleteOrder = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.orderDetail.delete({
            where: { id: parseInt(id) },
        });
        res.status(200).json({ message: 'Order deleted successfully' });
    }
    catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};