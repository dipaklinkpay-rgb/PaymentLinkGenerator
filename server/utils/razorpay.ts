import Razorpay from 'razorpay'
import crypto from 'crypto'

let razorpayClient: Razorpay | null = null

export function getRazorpayClient(): Razorpay | null {
  if (razorpayClient) return razorpayClient

  const config = useRuntimeConfig()
  const keyId = ((config.razorpayKeyId || process.env.RAZORPAY_KEY_ID || process.env.NUXT_RAZORPAY_KEY_ID) as string || '').trim()
  const keySecret = ((config.razorpayKeySecret || process.env.RAZORPAY_KEY_SECRET || process.env.NUXT_RAZORPAY_KEY_SECRET) as string || '').trim()

  if (keyId && keySecret) {
    try {
      razorpayClient = new Razorpay({
        key_id: keyId,
        key_secret: keySecret
      })
      console.log('⚡ [Razorpay] Client initialized with Key ID:', keyId.substring(0, 8) + '...')
      return razorpayClient
    } catch (err) {
      console.error('❌ [Razorpay] Client init error:', err)
      return null
    }
  }

  return null
}

export function isRazorpayActive(): boolean {
  return getRazorpayClient() !== null
}

export function getRazorpayKeyId(): string {
  const config = useRuntimeConfig()
  return ((config.razorpayKeyId || process.env.RAZORPAY_KEY_ID || process.env.NUXT_RAZORPAY_KEY_ID) as string || '').trim()
}

export function getRazorpayKeySecret(): string {
  const config = useRuntimeConfig()
  return ((config.razorpayKeySecret || process.env.RAZORPAY_KEY_SECRET || process.env.NUXT_RAZORPAY_KEY_SECRET) as string || '').trim()
}

export interface CreateOrderParams {
  amountInINR: number
  receipt: string
  notes?: Record<string, string>
}

export interface RazorpayOrderResult {
  orderId: string
  amountInPaise: number
  currency: string
  keyId: string
  isMock: boolean
}

/**
 * Creates a Razorpay Order for customer standard checkout
 */
export async function createRazorpayOrder(params: CreateOrderParams): Promise<RazorpayOrderResult> {
  const client = getRazorpayClient()
  const keyId = getRazorpayKeyId()
  const amountInPaise = Math.round(params.amountInINR * 100)

  if (client && keyId) {
    try {
      const order = await client.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: params.receipt,
        notes: params.notes || {}
      })

      return {
        orderId: order.id,
        amountInPaise,
        currency: order.currency || 'INR',
        keyId,
        isMock: false
      }
    } catch (err: any) {
      console.error('❌ [Razorpay Order Error]:', err?.error || err)
      throw createError({
        statusCode: 500,
        statusMessage: `Razorpay Order Error: ${err?.error?.description || err?.message || 'Failed to create order'}`
      })
    }
  }

  // Fallback / Sandbox simulator if no API keys present
  const mockOrderId = `order_mock_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`
  return {
    orderId: mockOrderId,
    amountInPaise,
    currency: 'INR',
    keyId: keyId || 'rzp_test_mock',
    isMock: true
  }
}

/**
 * Verify Razorpay payment signature
 */
export function verifyRazorpaySignature(params: {
  orderId: string
  paymentId: string
  signature: string
}): boolean {
  if (params.orderId.startsWith('order_mock_')) {
    return true
  }

  const keySecret = getRazorpayKeySecret()
  if (!keySecret) return true

  try {
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${params.orderId}|${params.paymentId}`)
      .digest('hex')

    return generatedSignature === params.signature
  } catch (err) {
    console.error('❌ [Razorpay Signature Verification Error]:', err)
    return false
  }
}

export interface CreatePaymentLinkParams {
  internalId: string
  amount: number // in INR e.g. 500
  description: string
  customer: {
    name: string
    email?: string
    contact?: string
  }
  fallbackUrl: string
  callbackBaseUrl: string
  notify?: {
    sms?: boolean
    email?: boolean
  }
  expireByMinutes?: number
}

export interface RazorpayLinkResult {
  razorpayLinkId: string
  shortUrl: string
  status: 'created' | 'paid' | 'expired' | 'cancelled'
  amountInPaise: number
  isMock: boolean
}

/**
 * Backwards compatibility: creates a Razorpay Payment Link
 */
export async function createRazorpayLink(params: CreatePaymentLinkParams): Promise<RazorpayLinkResult> {
  const client = getRazorpayClient()
  const amountInPaise = Math.round(params.amount * 100)
  const callbackUrl = `${params.callbackBaseUrl}/api/payment-links/callback?ref=${params.internalId}`

  if (client) {
    try {
      const payload: any = {
        amount: amountInPaise,
        currency: 'INR',
        accept_partial: false,
        description: params.description || `Payment for ${params.customer.name}`,
        customer: {
          name: params.customer.name,
          email: params.customer.email || undefined,
          contact: params.customer.contact ? formatContactNumber(params.customer.contact) : undefined
        },
        notify: {
          sms: Boolean(params.notify?.sms),
          email: Boolean(params.notify?.email)
        },
        reminder_enable: true,
        notes: {
          internal_id: params.internalId,
          fallback_url: params.fallbackUrl
        },
        callback_url: callbackUrl,
        callback_method: 'get'
      }

      if (params.expireByMinutes && params.expireByMinutes > 0) {
        payload.expire_by = Math.floor(Date.now() / 1000) + (params.expireByMinutes * 60)
      }

      const response: any = await client.paymentLink.create(payload)

      return {
        razorpayLinkId: response.id,
        shortUrl: response.short_url,
        status: response.status || 'created',
        amountInPaise,
        isMock: false
      }
    } catch (err: any) {
      console.error('❌ [Razorpay API Error]:', err?.error || err)
      throw createError({
        statusCode: 500,
        statusMessage: `Razorpay Error: ${err?.error?.description || err?.message || 'Failed to create payment link'}`
      })
    }
  }

  const mockLinkId = `plink_mock_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 6)}`
  const mockShortUrl = `${params.callbackBaseUrl}/pay/mock-${params.internalId}`

  return {
    razorpayLinkId: mockLinkId,
    shortUrl: mockShortUrl,
    status: 'created',
    amountInPaise,
    isMock: true
  }
}

function formatContactNumber(phone: string): string {
  const cleaned = phone.replace(/[^0-9+]/g, '')
  if (!cleaned.startsWith('+') && cleaned.length === 10) {
    return `+91${cleaned}`
  }
  return cleaned
}
