export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Link ID is required'
    })
  }

  const existing = await getConstantLinkById(id)
  if (!existing) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Payment link not found'
    })
  }

  await deleteConstantLink(id)

  return {
    success: true,
    message: 'Payment link deleted successfully'
  }
})
