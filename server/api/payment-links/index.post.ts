export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Request body is required'
    })
  }

  const { amount, title, description, redirectUrl, fallbackUrl, customSlug } = body

  // Validation
  const parsedAmount = Number(amount)
  if (isNaN(parsedAmount) || parsedAmount <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Amount must be a valid positive number in INR'
    })
  }

  const linkTitle = (title || description || '').trim()
  if (!linkTitle) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Title or description is required for the payment link'
    })
  }

  const targetUrl = (redirectUrl || fallbackUrl || '').trim()
  if (!targetUrl) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Redirection / Success fallback URL is required'
    })
  }

  // Ensure URL is properly formatted
  let formattedUrl = targetUrl
  if (!formattedUrl.startsWith('http://') && !formattedUrl.startsWith('https://')) {
    formattedUrl = `https://${formattedUrl}`
  }

  try {
    new URL(formattedUrl)
  } catch {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid redirection URL format. Example: https://example.com/thank-you'
    })
  }

  // Generate clean unique ID / slug
  let linkId = ''
  if (customSlug && typeof customSlug === 'string' && customSlug.trim()) {
    linkId = customSlug.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-')
  } else {
    // Clean, short 7-character alphanumeric slug
    const rand = Math.random().toString(36).substring(2, 8)
    linkId = `pay_${rand}`
  }

  // Determine base app URL for customer link
  const config = useRuntimeConfig(event)
  const reqHeaders = getHeaders(event)
  const host = reqHeaders['x-forwarded-host'] || reqHeaders.host || 'localhost:3000'
  const protocol = reqHeaders['x-forwarded-proto'] || (host.includes('localhost') ? 'http' : 'https')
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const dynamicUrl = vercelHost ? `https://${vercelHost}` : `${protocol}://${host}`

  const baseUrl = (config.public.appUrl && !config.public.appUrl.includes('localhost'))
    ? config.public.appUrl
    : (process.env.APP_URL && !process.env.APP_URL.includes('localhost') ? process.env.APP_URL : dynamicUrl)

  const now = new Date().toISOString()
  const amountInPaise = Math.round(parsedAmount * 100)

  const newLink: ConstantPaymentLink = {
    id: linkId,
    title: linkTitle,
    description: (description || '').trim(),
    amount: parsedAmount,
    amountInPaise,
    currency: 'INR',
    redirectUrl: formattedUrl,
    fallbackUrl: formattedUrl,
    status: 'active',
    createdAt: now,
    updatedAt: now,
    totalRevenue: 0,
    paymentCount: 0
  }

  await saveConstantLink(newLink)

  return {
    success: true,
    data: {
      ...newLink,
      publicUrl: `${baseUrl}/pay/${linkId}`
    }
  }
})
