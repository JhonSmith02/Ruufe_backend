import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { router as productRoutes } from './routes/product.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales obligatorios
app.use(cors());
app.use(express.json());

app.use('/api', productRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo de forma segura en http://localhost:${PORT}`);
});