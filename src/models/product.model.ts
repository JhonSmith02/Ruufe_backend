import { pool } from '../config/db.js';
import type { Product } from '../types/product.js';

export const ProductModel = {
    upsert: async (product: Product): Promise<void> => {
        const query = `
            INSERT INTO products (shopify_id, title, price, inventory_count)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (shopify_id) 
            DO UPDATE SET 
                title = EXCLUDED.title,
                price = EXCLUDED.price,
                inventory_count = EXCLUDED.inventory_count;
        `;
        const values = [product.shopify_id, product.title, product.price, product.inventory_count];
        await pool.query(query, values);
    },

    getAll: async (): Promise<Product[]> => {
        const query = 'SELECT * FROM products ORDER BY id DESC'; 
        const { rows } = await pool.query(query);
        return rows;
    }
};