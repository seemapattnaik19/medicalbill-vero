
CREATE TYPE bill_status AS ENUM ('pending','overdue','scheduled','executed');

CREATE TABLE IF NOT EXISTS providers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bills (
  id SERIAL PRIMARY KEY,
  provider_id INT REFERENCES providers(id),
  description TEXT,
  amount_cents INT NOT NULL,
  due_date DATE,
  status bill_status NOT NULL DEFAULT 'pending',
  source TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS attachments (
  id SERIAL PRIMARY KEY,
  bill_id INT REFERENCES bills(id) ON DELETE CASCADE,
  blob_url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INT NOT NULL,
  original_name TEXT,
  stored_name TEXT,
  stored_path TEXT,
  ocr_json JSONB,
  uploaded_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE attachments ADD COLUMN IF NOT EXISTS original_name TEXT;
ALTER TABLE attachments ADD COLUMN IF NOT EXISTS stored_name TEXT;
ALTER TABLE attachments ADD COLUMN IF NOT EXISTS stored_path TEXT;

CREATE TABLE IF NOT EXISTS schedules (
  id SERIAL PRIMARY KEY,
  bill_id INT REFERENCES bills(id) ON DELETE CASCADE,
  scheduled_for TIMESTAMPTZ NOT NULL,
  channel TEXT,
  status TEXT DEFAULT 'queued'
);
