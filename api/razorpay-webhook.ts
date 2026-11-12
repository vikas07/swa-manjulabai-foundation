import { createHmac, timingSafeEqual } from 'node:crypto'
import type { VercelRequest, VercelResponse } from '@vercel/node'

export const config = {
  api: {
    bodyParser: false,
  },
}

async function readRawBody(req: VercelRequest): Promise<Buffer> {
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
  }
  return Buffer.concat(chunks)
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ba.length !== bb.length) return false
  return timingSafeEqual(ba, bb)
}

type PaymentEntity = {
  id?: string
  order_id?: string
  amount?: number
  currency?: string
  status?: string
  email?: string
  contact?: string
  notes?: Record<string, string>
}

/**
 * Razorpay webhook endpoint.
 * Configure in Razorpay Dashboard → Webhooks:
 *   URL: https://swamanjulabaifoundation.org/api/razorpay-webhook
 *   Secret: set as RAZORPAY_WEBHOOK_SECRET
 *   Events: payment.captured, payment.failed, order.paid
 *
 * Env: RAZORPAY_WEBHOOK_SECRET
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET
  if (!webhookSecret) {
    return res.status(500).json({ error: 'RAZORPAY_WEBHOOK_SECRET is not configured' })
  }

  const raw = await readRawBody(req)
  const signature = req.headers['x-razorpay-signature']
  if (typeof signature !== 'string' || !signature) {
    return res.status(400).json({ error: 'Missing x-razorpay-signature' })
  }

  const expected = createHmac('sha256', webhookSecret).update(raw).digest('hex')
  if (!safeEqual(expected, signature)) {
    return res.status(400).json({ error: 'Invalid webhook signature' })
  }

  let payload: {
    event?: string
    payload?: { payment?: { entity?: PaymentEntity } }
  }
  try {
    payload = JSON.parse(raw.toString('utf8'))
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' })
  }

  const event = payload.event ?? 'unknown'
  const payment = payload.payload?.payment?.entity

  // Structured server log — plug email/DB/CRM here later.
  console.log(
    JSON.stringify({
      source: 'razorpay-webhook',
      event,
      paymentId: payment?.id,
      orderId: payment?.order_id,
      amountPaise: payment?.amount,
      currency: payment?.currency,
      status: payment?.status,
      email: payment?.email,
      contact: payment?.contact,
      notes: payment?.notes,
      at: new Date().toISOString(),
    }),
  )

  // Acknowledge quickly so Razorpay does not retry.
  return res.status(200).json({ received: true, event })
}
