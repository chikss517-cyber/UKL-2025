import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getEstimasi = async (req, res) => {
    const { id } = req.params;
    try {
        const coffee = await prisma.coffee.findUnique({
            where: { id: parseInt(id) }
        });

        if (!coffee) {
            return res.status(404).json({ message: "Coffee not found" });
        }

        let estimatedTime = 5; 

        if (coffee.size.toLowerCase() === "small") estimatedTime = 3;
        if (coffee.size.toLowerCase() === "medium") estimatedTime = 5;
        if (coffee.size.toLowerCase() === "large") estimatedTime = 7;

        res.status(200).json({
            ...coffee,
            estimatedPreparationTime: estimatedTime + " minutes"
        });

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

export const getAllEstimasi = async (req, res) => {
    try {
        const coffees = await prisma.coffee.findMany();
        const coffeesWithEstimation = coffees.map(coffee => {
            let estimatedTime = 5;
            if (coffee.size.toLowerCase() === "small") estimatedTime = 3;
            if (coffee.size.toLowerCase() === "medium") estimatedTime = 5;
            if (coffee.size.toLowerCase() === "large") estimatedTime = 7;
            return {
                ...coffee,
                estimatedPreparationTime: estimatedTime + " minutes"
            };
        });
        res.status(200).json(coffeesWithEstimation);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }   
};