import { VercelRequest, VercelResponse } from '@vercel/node'
import { getAllShortURLs, deleteShortURL, updateShortURL } from '../src/lib/api'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // 验证 Token
  const token = req.headers.authorization?.replace('Bearer ', '')
  const adminToken = process.env.ADMIN_TOKEN

  if (!token || token !== adminToken) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  switch (req.method) {
    case 'GET':
      return handleGetAll(res)
    case 'DELETE':
      return handleDelete(req, res)
    case 'PUT':
      return handleUpdate(req, res)
    default:
      return res.status(405).json({ error: 'Method not allowed' })
  }
}

// 获取所有短链接
async function handleGetAll(res: VercelResponse) {
  try {
    const urls = await getAllShortURLs()
    return res.status(200).json({
      success: true,
      data: urls.map(url => ({
        id: url.id,
        short_code: url.short_code,
        original_url: url.original_url,
        has_password: !!url.password_hash,
        expires_at: url.expires_at,
        is_disabled: url.is_disabled,
        click_count: url.click_count,
        created_at: url.created_at,
        updated_at: url.updated_at,
      })),
    })
  } catch (error: any) {
    console.error('Get all short URLs error:', error)
    return res.status(500).json({ 
      error: 'Failed to get short URLs',
      message: error.message 
    })
  }
}

// 删除短链接
async function handleDelete(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'ID is required' })
  }

  try {
    await deleteShortURL(parseInt(id))
    return res.status(200).json({ success: true })
  } catch (error: any) {
    console.error('Delete short URL error:', error)
    return res.status(500).json({ 
      error: 'Failed to delete short URL',
      message: error.message 
    })
  }
}

// 更新短链接
async function handleUpdate(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query
  const { original_url, short_code, password, expires_at, is_disabled } = req.body

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'ID is required' })
  }

  try {
    const updated = await updateShortURL(parseInt(id), {
      original_url,
      short_code,
      password,
      expires_at,
      is_disabled,
    })

    return res.status(200).json({
      success: true,
      data: {
        id: updated.id,
        short_code: updated.short_code,
        original_url: updated.original_url,
        has_password: !!updated.password_hash,
        expires_at: updated.expires_at,
        is_disabled: updated.is_disabled,
        click_count: updated.click_count,
        created_at: updated.created_at,
        updated_at: updated.updated_at,
      },
    })
  } catch (error: any) {
    console.error('Update short URL error:', error)
    return res.status(500).json({ 
      error: 'Failed to update short URL',
      message: error.message 
    })
  }
}
