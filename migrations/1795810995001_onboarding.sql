CREATE TABLE organizations (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20), -- buyer/seller
    legal_name TEXT,
    tax_id TEXT,
    country TEXT,
    status TEXT DEFAULT 'pending'
);

CREATE TABLE seller_verifications (
    id SERIAL PRIMARY KEY,
    org_id INT REFERENCES organizations(id),
    status VARCHAR(50) DEFAULT 'not_submitted',
    verification_documents JSONB
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    org_id INT REFERENCES organizations(id),
    name TEXT,
    specs JSONB,
    floor_price_minor INT, -- integer minor units (no floating point!)
    currency TEXT
);
