import express from 'express';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import menuRoutes from './routes/menu.routes.js';
import kasirRoutes from './routes/kasir.routes.js';
import orderDetailRoutes from './routes/orderDetail.routes.js';
import estimasiRoutes from './routes/estimasi.routes.js';
import laporanRoutes from './routes/laporan.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 2008;

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/menu', menuRoutes);
app.use('/kasir', kasirRoutes);
app.use('/order-details', orderDetailRoutes);
app.use('/estimasi', estimasiRoutes);
app.use('/laporan', laporanRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});