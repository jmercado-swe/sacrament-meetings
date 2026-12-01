-- Run this in Vercel: Storage -> your database -> Query (turn Read-only off)
CREATE TABLE IF NOT EXISTS users (
  id       SERIAL       PRIMARY KEY,
  name     VARCHAR(255) NOT NULL,
  email    TEXT         NOT NULL UNIQUE,
  password TEXT         NOT NULL  -- bcrypt hash, never the real password
);

-- Demo leader account. Email: bishop@example.com  Password: Bishop2026!
INSERT INTO users (name, email, password)
VALUES ('Bishop Daniel Santos', 'bishop@example.com', '$2b$10$tY/g3Fq9.7/iyIqKvPu/mOAEISrPBjcQuvy5NXnn7El/UPyZfj0lu')
ON CONFLICT (email) DO NOTHING;
