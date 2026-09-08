export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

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
      statusMessage: 'Payment link not found or has been removed'
    })
  }

  if (link.status === 'archived') {
    throw createError({
      statusCode: 410,
      statusMessage: 'This payment link is no longer active'
    })
  }

  return {
    success: true,
    data: {
      id: link.id,
      title: link.title,
      description: link.description,
      amount: link.amount,
      currency: link.currency || 'INR',
      keyId: getRazorpayKeyId() || 'rzp_test_mock'
    }
  }
})
