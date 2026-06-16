import type { Request, Response } from 'express';
import { ProductService } from '../services/shopify.service.js';

export const sync = async (req: Request, res: Response) => {
    try {
        const result = await ProductService.syncProducts();
        res.status(200).json(result);
    } catch (error: any) {
        const errorDetallado = error.response ? error.response.data : error.message;

        console.error("ERROR:", errorDetallado);

        res.status(500).json({
            error: 'Error al sincronizar',
            detalle: errorDetallado
        });
    }
};

export const list = async (req: Request, res: Response) => {
    try {
        const products = await ProductService.getLocalProducts();
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener productos locales de PostgreSQL' });
    }
};