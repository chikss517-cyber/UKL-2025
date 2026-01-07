import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getKasirs = async (req, res) => {
    try {
        const kasirs = await prisma.orderList.findMany();
        res.status(200).json(kasirs);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const getKasir = async (req, res) => {
    const { id } = req.params;
    try {
        const kasir = await prisma.orderList.findUnique({ where: { id: parseInt(id) } });
        if (!kasir) return res.status(404).json({ message: 'Kasir not found' });
        res.status(200).json(kasir);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const addKasir = async (req, res) => {
    const { customerName, orderType, orderDate } = req.body;

    if (!customerName || !orderType || !orderDate)
        return res.status(400).json({ message: "Customer name, order type, and order date are required" });

    try {
        const newKasir = await prisma.orderList.create({
            data: { 
                customerName,
                orderType,
                orderDate,
            },
        });
        res.status(201).json({ message: 'Kasir added successfully', kasir: newKasir });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const updateKasir = async (req, res) => {
    const { id } = req.params;
    const { customerName, orderType, orderDate } = req.body;

    if (!customerName || !orderType || !orderDate)
        return res.status(400).json({ message: "Customer name, order type, and order date are required" });

    try {
        const updatedKasir = await prisma.orderList.update({
            where: { id: parseInt(id) },
            data: { 
                customerName,
                orderType,
                orderDate,
            },
        });
        res.status(200).json({ message: 'Kasir updated successfully', kasir: updatedKasir });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const deleteKasir = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.orderList.delete({ where: { id: parseInt(id) } });
        res.status(200).json({ message: 'Kasir deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};
