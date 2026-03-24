import { sql } from '@vercel/postgres'

export interface ShortURL {
  id: number
  short_code: string
  original_url: string
  password_hash: string | null
  expires_at: string | null
  is_disabled: boolean
  click_count: number
  created_at: string
  updated_at: string
}

export interface CreateShortURLInput {
  original_url: string
  short_code?: string
  password?: string
  expires_at?: string
}

export interface UpdateShortURLInput {
  original_url?: string
  short_code?: string
  password?: string
  expires_at?: string
  is_disabled?: boolean
}

// 生成随机短码
export function generateShortCode(length = 6): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

// 创建短链接
export async function createShortURL(input: CreateShortURLInput): Promise<ShortURL> {
  const short_code = input.short_code || generateShortCode()

  // 检查短码是否已存在
  const existingShortCode = await sql.query<ShortURL>(
    'SELECT * FROM short_urls WHERE short_code = $1',
    [short_code]
  )
  if (existingShortCode.rows.length > 0) {
    throw new Error('Short code already exists')
  }

  const result = await sql.query<ShortURL>(
    `INSERT INTO short_urls (short_code, original_url, password_hash, expires_at)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [
      short_code,
      input.original_url,
      input.password ? await hashPassword(input.password) : null,
      input.expires_at || null,
    ]
  )

  return result.rows[0]
}

// 获取短链接
export async function getShortURL(short_code: string): Promise<ShortURL | null> {
  const result = await sql.query<ShortURL>(
    'SELECT * FROM short_urls WHERE short_code = $1',
    [short_code]
  )
  return result.rows[0] || null
}

// 获取所有短链接
export async function getAllShortURLs(): Promise<ShortURL[]> {
  const result = await sql.query<ShortURL>(
    'SELECT * FROM short_urls ORDER BY created_at DESC'
  )
  return result.rows
}

// 更新短链接
export async function updateShortURL(id: number, input: UpdateShortURLInput): Promise<ShortURL> {
  const updates: string[] = []
  const values: any[] = []
  let paramIndex = 1

  if (input.original_url !== undefined) {
    updates.push(`original_url = $${paramIndex++}`)
    values.push(input.original_url)
  }
  if (input.short_code !== undefined) {
    updates.push(`short_code = $${paramIndex++}`)
    values.push(input.short_code)
  }
  if (input.password !== undefined) {
    updates.push(`password_hash = $${paramIndex++}`)
    values.push(input.password ? await hashPassword(input.password) : null)
  }
  if (input.expires_at !== undefined) {
    updates.push(`expires_at = $${paramIndex++}`)
    values.push(input.expires_at || null)
  }
  if (input.is_disabled !== undefined) {
    updates.push(`is_disabled = $${paramIndex++}`)
    values.push(input.is_disabled)
  }

  updates.push(`updated_at = CURRENT_TIMESTAMP`)
  values.push(id)

  const query = `
    UPDATE short_urls 
    SET ${updates.join(', ')}
    WHERE id = $${paramIndex}
    RETURNING *
  `

  const result = await sql.query<ShortURL>(query, values)
  return result.rows[0]
}

// 删除短链接
export async function deleteShortURL(id: number): Promise<void> {
  await sql.query('DELETE FROM short_urls WHERE id = $1', [id])
}

// 增加点击次数
export async function incrementClickCount(short_code: string): Promise<void> {
  await sql.query(
    'UPDATE short_urls SET click_count = click_count + 1, updated_at = CURRENT_TIMESTAMP WHERE short_code = $1',
    [short_code]
  )
}

// 简单的密码哈希（生产环境建议使用 bcrypt）
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + 'shroturl-salt')
  const hash = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

// 验证密码
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const newHash = await hashPassword(password)
  return newHash === hash
}
