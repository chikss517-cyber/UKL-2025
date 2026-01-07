import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password)
    return res.status(400).json({ message: "Name, email, and password are required" });
    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser)
        return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
            data: {
            name,
            email,
            password: hashedPassword,
            role: role || "customer",
        },
    });

    res.status(201).json({ message: 'User registered successfully', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};
export const login = async (req, res) => {
    const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: "Email and password are required" });    
    try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user)
        return res.status(400).json({ message: 'Invalid email or password' });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
        return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign(
        { userId: user.id, role: user.role },
        process.env.JWT_SECRET || 'rahasia123',
        { expiresIn: '1h' }
    );

    res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const getALLProfile = async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const updateProfile = async (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;

    if (!name || !email)
        return res.status(400).json({ message: "Name and email are required" });

    try {
        const user = await prisma.user.findUnique({ where: { id: parseInt(id) } });
        if (!user)
            return res.status(404).json({ message: 'User not found' });

        let updatedData = { name, email };

        if (password) {
            const hashedPassword = await bcrypt.hash(password, 10);
            updatedData.password = hashedPassword;
        }

        const updatedUser = await prisma.user.update({
            where: { id: parseInt(id) },
            data: updatedData,
        });

        res.status(200).json({ message: 'Profile updated successfully', user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};

export const deleteProfile = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await prisma.user.findUnique({ where: { id: parseInt(id) } });
        if (!user)
            return res.status(404).json({ message: 'User not found' });
        
        await prisma.user.delete({ where: { id: parseInt(id) } });
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Internal server error', error: error.message });
    }
};