export default defineEventHandler((event) => {
  const isRzp = isRazorpayActive()
  const isFirestore = isFirestoreActive()
  const config = useRuntimeConfig(event)

  const keyId = ((config.razorpayKeyId || process.env.RAZORPAY_KEY_ID || process.env.NUXT_RAZORPAY_KEY_ID) as string || '').trim()
  const projectId = ((config.firebaseProjectId || process.env.FIREBASE_PROJECT_ID || process.env.NUXT_FIREBASE_PROJECT_ID) as string || '').trim()
  const appUrl = (config.public.appUrl as string) || process.env.APP_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

  return {
    success: true,
    razorpay: {
      active: isRzp,
      keyId: keyId ? `${keyId.substring(0, 8)}...` : null,
      mode: keyId.startsWith('rzp_live') ? 'live' : keyId.startsWith('rzp_test') ? 'test' : 'mock'
    },
    firebase: {
      active: isFirestore,
      projectId: projectId || null,
      mode: isFirestore ? 'firestore_cloud' : 'in_memory_fallback'
    },
    appUrl
  }
})
