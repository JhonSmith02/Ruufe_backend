import axios from 'axios';
import { ProductModel } from '../models/product.model.js';
import type { Product } from '../types/product.js';

export const ProductService = {
    syncProducts: async () => {
        const store = process.env.SHOPIFY_STORE;

        const url = `https://${store}/admin/api/2024-01/products.json`;

        const { data } = await axios.get(url, {
            headers: {
                'X-Shopify-Access-Token': 'TOKEN AQUI!!!!'
            }
        });

        const shopifyProducts = data.products || [];

        for (const p of shopifyProducts) {
            const firstVariant = p.variants?.[0];

            // Transformación y formateo seguro de tipos numéricos
            const price = firstVariant ? Math.round(parseFloat(firstVariant.price)) : 0;
            const inventory = firstVariant ? firstVariant.inventory_quantity : 0;

            await ProductModel.upsert({
                shopify_id: p.id,
                title: p.title,
                price,
                inventory_count: inventory
            });
        }

        return { success: true, count: shopifyProducts.length };
    },

    getLocalProducts: async (): Promise<Product[]> => {
        return await ProductModel.getAll();
    }
};