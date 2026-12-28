CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    department VARCHAR(100) NOT NULL
);

INSERT INTO users (name, email, department)
VALUES
    ('John Mensah', 'john@gmail.com', 'IT'),
    ('Mary Smith', 'mary@gmail.com', 'Finance'),
    ('David Brown', 'david@gmail.com', 'HR')
ON CONFLICT (email) DO NOTHING;
