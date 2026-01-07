import pkg from "@prisma/client";
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

export const getDailySalesReport = async (req, res) => {
    try {
        const { date } = req.query; // format: 2025-12-02

        if (!date) {
            return res.status(400).json({ message: "Format ?date=YYYY-MM-DD wajib diisi" });
        }

        const orders = await prisma.orderList.findMany({
            where: { orderDate: date },
            include: {
                orderDetails: {
                    include: {
                        coffee: true
                    }
                }
            }
        });

        if (orders.length === 0) {
            return res.status(200).json({
                success: true,
                date,
                message: "Tidak ada penjualan pada tanggal ini",
                total_orders: 0,
                total_items_sold: 0,
                total_revenue: 0,
                details: []
            });
        }

        let totalItems = 0;
        let totalRevenue = 0;

        const reportDetails = orders.map(order => {
            const items = order.orderDetails.map(d => {
                const subtotal = d.quantity * d.price;
                totalItems += d.quantity;
                totalRevenue += subtotal;

                return {
                    coffee: d.coffee.name,
                    quantity: d.quantity,
                    unit_price: d.price,
                    subtotal
                };
            });

            return {
                orderId: order.id,
                customerName: order.customerName,
                items
            };
        });

        res.status(200).json({
            success: true,
            date,
            total_orders: orders.length,
            total_items_sold: totalItems,
            total_revenue: totalRevenue,
            details: reportDetails
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
};

