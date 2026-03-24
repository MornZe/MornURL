import { VercelRequest, VercelResponse } from '@vercel/node'
import { getShortURL, incrementClickCount, verifyPassword } from '../src/lib/api'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 只允许 GET 请求
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { code, password } = req.query

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Short code is required' })
  }

  try {
    // 获取短链接
    const shortURL = await getShortURL(code)

    if (!shortURL) {
      return res.status(404).json({ error: 'Short URL not found' })
    }

    // 检查是否被禁用
    if (shortURL.is_disabled) {
      return res.status(403).json({ error: 'This short URL has been disabled' })
    }

    // 检查是否过期
    if (shortURL.expires_at) {
      const expiresAt = new Date(shortURL.expires_at)
      if (expiresAt < new Date()) {
        return res.status(403).json({ error: 'This short URL has expired' })
      }
    }

    // 检查密码
    if (shortURL.password_hash) {
      if (!password) {
        return res.status(401).json({ 
          error: 'Password required',
          requires_password: true 
        })
      }

      const isValid = await verifyPassword(password as string, shortURL.password_hash)
      if (!isValid) {
        return res.status(403).json({ error: 'Invalid password' })
      }
    }

    // 增加点击次数
    await incrementClickCount(code)

    // 重定向到原始 URL
    res.redirect(302, shortURL.original_url)
  } catch (error: any) {
    console.error('Redirect error:', error)
    return res.status(500).json({ 
      error: 'Failed to redirect',
      message: error.message 
    })
  }
}
