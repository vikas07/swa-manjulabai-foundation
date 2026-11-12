import { createHmac, timingSafeEqual } from 'node:crypto'
import type { VercelRequest, VercelResponse } from '@vercel/node'

type Body = {
  razorpay_order_id?: string
  razorpay_payment_id?: string
  razorpay_signature?: string
}

function json(res: VercelResponse, status: number, body: unknown) {
  res.status(status).setHeader('Content-Type', 'application/json').json(body)
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ba.length !== bb.length) return false
  return timingSafeEqual(ba, bb)
}

/**
 * Confirms a Razorpay Checkout payment with HMAC signature verification.
 * Call this from the browser handler before showing /donate/success.
 *
 * Env: RAZORPAY_KEY_SECRET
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

  const keySecret = process.env.RAZORPAY_KEY_SECRET
  if (!keySecret) {
    return json(res, 500, { error: 'RAZORPAY_KEY_SECRET is not configured' })
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as Body
  const orderId = body.razorpay_order_id?.trim()
  const paymentId = body.razorpay_payment_id?.trim()
  const signature = body.razorpay_signature?.trim()

  if (!orderId || !paymentId || !signature) {
    return json(res, 400, { error: 'Missing Razorpay payment fields' })
  }

  const expected = createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex')

  if (!safeEqual(expected, signature)) {
    return json(res, 400, { verified: false, error: 'Invalid payment signature' })
  }

  return json(res, 200, {
    verified: true,
    orderId,
    paymentId,
  })
}
