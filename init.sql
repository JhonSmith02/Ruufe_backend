
CREATE TABLE clients (
    id SERIAL PRIMARY KEY, 
    tier VARCHAR
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    shopify_id BIGINT UNIQUE NOT NULL,
    title VARCHAR(255),
    price INTEGER,
    inventory_count INTEGER
);

CREATE TABLE rules (
    code VARCHAR UNIQUE, 
    type VARCHAR
);


CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE
);

CREATE TABLE items (
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    PRIMARY KEY (order_id, product_id)
);