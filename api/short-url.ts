import { VercelRequest, VercelResponse } from '@vercel/node'
import { createShortURL, CreateShortURLInput } from '../src/lib/api'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 只允许 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { original_url, short_code, password, expires_at }: CreateShortURLInput = req.body

    // 验证必填字段
    if (!original_url) {
      return res.status(400).json({ error: 'Original URL is required' })
    }

    // 验证 URL 格式
    try {
      new URL(original_url)
    } catch {
      return res.status(400).json({ error: 'Invalid URL format' })
    }

    // 创建短链接
    const shortURL = await createShortURL({
      original_url,
      short_code,
      password,
      expires_at,
    })

    return res.status(201).json({
      success: true,
      data: {
        id: shortURL.id,
        short_code: shortURL.short_code,
        original_url: shortURL.original_url,
        has_password: !!shortURL.password_hash,
        expires_at: shortURL.expires_at,
        is_disabled: shortURL.is_disabled,
        click_count: shortURL.click_count,
        created_at: shortURL.created_at,
      },
    })
  } catch (error: any) {
    console.error('Create short URL error:', error)
    return res.status(500).json({ 
      error: 'Failed to create short URL',
      message: error.message 
    })
  }
}
