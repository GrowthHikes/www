-- Cloudflare D1 Schema for GrowthHikes CRM & Connected Lead Database

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT,
  budget TEXT,
  timeline TEXT,
  notes TEXT,
  score INTEGER DEFAULT 75,
  tier TEXT DEFAULT 'Standard Priority',
  status TEXT DEFAULT 'new', -- 'new', 'contacted', 'qualified', 'proposal', 'closed_won', 'closed_lost'
  source TEXT DEFAULT 'website',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lead_interactions (
  id TEXT PRIMARY KEY,
  lead_id TEXT NOT NULL,
  action TEXT NOT NULL, -- 'note', 'email_sent', 'call', 'stage_change'
  content TEXT,
  created_by TEXT DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
