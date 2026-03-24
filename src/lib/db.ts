import { sql } from '@vercel/postgres'

export async function createTables() {
  // 创建短链接表
  await sql.query(`
    CREATE TABLE IF NOT EXISTS short_urls (
      id SERIAL PRIMARY KEY,
      short_code VARCHAR(20) UNIQUE NOT NULL,
      original_url TEXT NOT NULL,
      password_hash VARCHAR(255),
      expires_at TIMESTAMP WITH TIME ZONE,
      is_disabled BOOLEAN DEFAULT FALSE,
      click_count INTEGER DEFAULT 0,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // 创建索引
  await sql.query(
    'CREATE INDEX IF NOT EXISTS idx_short_code ON short_urls(short_code)'
  )
}
