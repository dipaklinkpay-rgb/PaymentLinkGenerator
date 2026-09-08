export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Link ID is required'
    })
  }

  const transactions = await getTransactionsByLinkId(id)

  return {
    success: true,
    data: transactions
  }
})
