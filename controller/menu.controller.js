import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getMenus = async (req, res) => {
    try {
        const menus = await prisma.coffee.findMany();
        res.status(200).json(menus);
    } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const getMenuItemBasic = async (req, res) => {
const { id } = req.params;
    try {
        const menuItem = await prisma.coffee.findUnique({ where: { id: parseInt(id) } });
        if (!menuItem) return res.status(404).json({ message: 'Menu item not found' });
        res.status(200).json(menuItem);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const addMenuItem = async (req, res) => {
    const { name, price, size } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!name || !price || !size)
        return res.status(400).json({ message: "Name, size, and price are required" });

    try {
    const newMenuItem = await prisma.coffee.create({
        data: {
            name,
            price: parseFloat(price),
            size,
            image,
        },
    });
    res.status(201).json({ message: 'Menu item added successfully', item: newMenuItem });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const updateMenuItem = async (req, res) => {
    const { id } = req.params;
    const { name, price, size } = req.body;
    const image = req.file ? req.file.filename : undefined;

    if (!name || !price || !size)
        return res.status(400).json({ message: "Name, size, and price are required" });

    try {
    const updatedMenuItem = await prisma.coffee.update({
        where: { id: parseInt(id) },
        data: {
            name,
            price: parseFloat(price),
            size,
            ...(image && { image }),
        },
    });
    res.status(200).json({ message: 'Menu item updated successfully', item: updatedMenuItem });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const deleteMenuItem = async (req, res) => {
    const { id } = req.params;

    try {
    const menuItem = await prisma.coffee.findUnique({
        where: { id: parseInt(id) },
    });

    if (!menuItem) {
        return res.status(404).json({ message: 'Menu item not found' });
    }

    const deletedMenuItem = await prisma.coffee.delete({
        where: { id: parseInt(id) },
    });

    res.status(200).json({ message: 'Menu item deleted successfully', item: deletedMenuItem });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const getMenuItem = async (req, res) => {
    const { id } = req.params;

    try {
        const menuItem = await prisma.coffee.findUnique({
            where: { id: parseInt(id) },
            include: {
                orderItems: {
                    select: { qty: true }
                },
                _count: {
                    select: { orderItems: true }
                }
            }
        });

        if (!menuItem)
            return res.status(404).json({ message: 'Menu item not found' });

        const totalQty = menuItem.orderItems.reduce((acc, item) => acc + item.qty, 0);

        res.status(200).json({
            id: menuItem.id,
            name: menuItem.name,
            size: menuItem.size,
            price: menuItem.price,
            image: menuItem.image,
            totalOrders: menuItem._count.orderItems,
        });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const seedMenu = async (req, res) => {
    try {
        const seedData = [
            {
                name: "Kopi Hitam",
                price: 10000,
                size: "Medium",
                image: null
            },
            {
                name: "Kopi Susu",
                price: 15000,
                size: "Medium",
                image: null
            },
            {
                name: "Snack Pisang Goreng",
                price: 12000,
                size: "Regular",
                image: null
            }
        ];

        await prisma.coffee.createMany({
            data: seedData,
            skipDuplicates: true
        });

        res.status(201).json({
            message: "Default menus added successfully",
            items: seedData
        });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
