import type { PaymentTransaction } from '~/server/utils/firebase'

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Payment link ID is required'
    })
  }

  const link = await getConstantLinkById(id)
  if (!link) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Payment link not found'
    })
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, customer } = body || {}

  if (!razorpay_order_id || !razorpay_payment_id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Incomplete payment confirmation details'
    })
  }

  // 1. Cryptographically verify signature if not mock
  if (!razorpay_order_id.startsWith('order_mock_')) {
    if (!razorpay_signature) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing payment signature'
      })
    }

    const isValid = verifyRazorpaySignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature
    })

    if (!isValid) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid payment signature verification failed'
      })
    }
  }

  // 2. Prepare transaction document for Firestore
  const txId = `txn_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`
  const now = new Date().toISOString()

  const transactionRecord: PaymentTransaction = {
    id: txId,
    linkId: link.id,
    linkTitle: link.title,
    amount: link.amount,
    amountInPaise: link.amountInPaise,
    currency: link.currency || 'INR',
    customer: {
      name: customer?.name?.trim() || 'Anonymous Customer',
      email: customer?.email?.trim() || '',
      phone: customer?.phone?.trim() || ''
    },
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature || undefined,
    status: 'paid',
    redirectUrl: link.redirectUrl,
    createdAt: now,
    paidAt: now
  }

  // 3. Save transaction and increment link stats in Cloud Firestore
  await recordPaymentTransaction(transactionRecord)

  // 4. Construct customer redirect URL
  let targetUrl = link.redirectUrl
  try {
    const parsed = new URL(targetUrl)
    parsed.searchParams.set('payment_status', 'success')
    parsed.searchParams.set('payment_id', razorpay_payment_id)
    parsed.searchParams.set('order_id', razorpay_order_id)
    parsed.searchParams.set('link_id', link.id)
    targetUrl = parsed.toString()
  } catch {
    const separator = targetUrl.includes('?') ? '&' : '?'
    targetUrl = `${targetUrl}${separator}payment_status=success&payment_id=${encodeURIComponent(razorpay_payment_id)}`
  }

  return {
    success: true,
    message: 'Payment verified successfully',
    transactionId: txId,
    redirectUrl: targetUrl
  }
})
