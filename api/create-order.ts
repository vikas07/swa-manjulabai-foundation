import type { VercelRequest, VercelResponse } from '@vercel/node'

type CreateOrderBody = {
  provider?: string
  amount?: number
  currency?: string
  receipt?: string
  notes?: Record<string, string>
  purpose?: string
  donorName?: string
  donorEmail?: string
  donorPhone?: string
}

function json(res: VercelResponse, status: number, body: unknown) {
  res.status(status).setHeader('Content-Type', 'application/json').json(body)
}

/**
 * Creates a Razorpay order. Secret key must stay on the server.
 *
 * Env:
 * - RAZORPAY_KEY_ID (or VITE_RAZORPAY_KEY_ID)
 * - RAZORPAY_KEY_SECRET
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' })
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as CreateOrderBody
  const provider = body.provider ?? 'razorpay'

  if (provider !== 'razorpay') {
    return json(res, 400, {
      error: `Provider "${provider}" is not implemented on this endpoint yet.`,
    })
  }

  const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET

  if (!keyId || !keySecret) {
    return json(res, 500, {
      error:
        'Razorpay is not configured. Set RAZORPAY_KEY_ID (or VITE_RAZORPAY_KEY_ID) and RAZORPAY_KEY_SECRET.',
    })
  }

  const amount = Number(body.amount)
  if (!Number.isFinite(amount) || amount < 100) {
    return json(res, 400, { error: 'Amount must be at least 100 paise (₹1).' })
  }

  const currency = body.currency || 'INR'
  const receipt = (body.receipt || `smf_${Date.now()}`).slice(0, 40)
  const notes = {
    ...(body.notes ?? {}),
    ...(body.purpose ? { purpose: body.purpose } : {}),
    ...(body.donorName ? { donorName: body.donorName } : {}),
    ...(body.donorEmail ? { donorEmail: body.donorEmail } : {}),
    ...(body.donorPhone ? { donorPhone: body.donorPhone } : {}),
  }

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64')

  try {
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount),
        currency,
        receipt,
        notes,
      }),
    })

    const data = (await rzpRes.json()) as { id?: string; error?: { description?: string } }

    if (!rzpRes.ok || !data.id) {
      return json(res, rzpRes.status || 502, {
        error: data.error?.description || 'Failed to create Razorpay order',
      })
    }

    return json(res, 200, { id: data.id })
  } catch {
    return json(res, 502, { error: 'Could not reach Razorpay' })
  }
}
