export default defineEventHandler(async (event) => {
  try {
    const links = await getAllConstantLinks()

    const config = useRuntimeConfig(event)
    const reqHeaders = getHeaders(event)
    const host = reqHeaders['x-forwarded-host'] || reqHeaders.host || 'localhost:3000'
    const protocol = reqHeaders['x-forwarded-proto'] || (host.includes('localhost') ? 'http' : 'https')
    const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    const dynamicUrl = vercelHost ? `https://${vercelHost}` : `${protocol}://${host}`

    const baseUrl = (config.public.appUrl && !config.public.appUrl.includes('localhost'))
      ? config.public.appUrl
      : (process.env.APP_URL && !process.env.APP_URL.includes('localhost') ? process.env.APP_URL : dynamicUrl)

    const formattedLinks = links.map(link => ({
      ...link,
      publicUrl: `${baseUrl}/pay/${link.id}`
    }))

    return {
      success: true,
      count: formattedLinks.length,
      links: formattedLinks
    }
  } catch (err: any) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to fetch payment links: ${err.message}`
    })
  }
})
