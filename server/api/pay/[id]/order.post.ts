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
  if (!link || link.status === 'archived') {
    throw createError({
      statusCode: 404,
      statusMessage: 'Payment link is invalid or unavailable'
    })
  }

  const { customer } = body || {}

  if (!customer?.name || typeof customer.name !== 'string' || !customer.name.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide your full name'
    })
  }

  if (!customer?.email || typeof customer.email !== 'string' || !customer.email.includes('@')) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please provide a valid email address'
    })
  }

  const receipt = `rcpt_${link.id.substring(0, 10)}_${Date.now().toString(36)}`

  const orderResult = await createRazorpayOrder({
    amountInINR: link.amount,
    receipt,
    notes: {
      linkId: link.id,
      linkTitle: link.title,
      customerName: customer.name.trim(),
      customerEmail: customer.email.trim(),
      customerPhone: customer.phone ? customer.phone.trim() : ''
    }
  })

  return {
    success: true,
    data: {
      orderId: orderResult.orderId,
      amountInPaise: orderResult.amountInPaise,
      amount: link.amount,
      currency: orderResult.currency,
      keyId: orderResult.keyId,
      isMock: orderResult.isMock
    }
  }
})
