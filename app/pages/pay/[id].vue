<template>
  <div class="min-h-screen bg-[#07090e] bg-grid-mesh flex flex-col items-center justify-center p-4 sm:p-6 selection:bg-brand-500 selection:text-white">
    <!-- Ambient glowing backgrounds -->
    <div class="fixed top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
    <div class="fixed bottom-10 right-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

    <div class="relative w-full max-w-md glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 animate-slide-up">
      <!-- Top Brand Header -->
      <div class="flex items-center justify-between pb-5 border-b border-slate-800/80 mb-6">
        <div class="flex items-center space-x-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center shadow-md shadow-brand-500/20">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 class="font-bold text-white text-base tracking-tight">Razorpay<span class="text-brand-400">Bullet</span></h1>
            <p class="text-[11px] text-slate-400">Official Secure Checkout</p>
          </div>
        </div>
        <span class="text-[10px] font-mono tracking-wider font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center space-x-1">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>256-BIT SSL</span>
        </span>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="py-16 text-center text-slate-400 space-y-3">
        <div class="w-9 h-9 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p class="text-sm font-medium text-slate-300">Loading payment details...</p>
      </div>

      <!-- Link Not Found / Error State -->
      <div v-else-if="errorMessage && !linkData" class="py-10 text-center space-y-3">
        <div class="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <p class="text-rose-400 font-semibold text-sm">{{ errorMessage }}</p>
        <p class="text-xs text-slate-400">Please check the link URL or contact the merchant.</p>
      </div>

      <!-- Payment Success & Redirecting Overlay -->
      <div v-else-if="paymentSuccess" class="py-8 text-center space-y-4 animate-fade-in">
        <div class="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h2 class="text-xl font-bold text-white">Payment Successful!</h2>
          <p class="text-xs text-emerald-400 mt-1 font-mono">Transaction ID: {{ lastTxId }}</p>
        </div>
        <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-2">
          <div class="flex items-center justify-center space-x-2 text-brand-400">
            <div class="w-4 h-4 border-2 border-brand-400 border-t-transparent rounded-full animate-spin"></div>
            <span class="font-medium">Redirecting you to merchant site...</span>
          </div>
          <p class="text-[11px] text-slate-500 truncate">Target: {{ redirectTarget }}</p>
        </div>
        <a 
          :href="redirectTarget"
          class="inline-block text-xs text-brand-400 hover:text-brand-300 underline underline-offset-2"
        >
          Click here if not redirected automatically
        </a>
      </div>

      <!-- Customer Checkout Form -->
      <div v-else class="space-y-6">
        <!-- Order / Price Summary Card -->
        <div class="bg-gradient-to-b from-slate-900/90 to-slate-900/50 border border-slate-800 rounded-2xl p-5 text-center relative overflow-hidden">
          <div class="absolute -top-12 -right-12 w-28 h-28 bg-brand-500/10 rounded-full blur-xl pointer-events-none" />
          <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">Total Payable Amount</span>
          <div class="text-4xl font-black text-white tracking-tight">
            ₹{{ linkData.amount?.toLocaleString('en-IN') }}
          </div>
          <h3 class="text-sm font-semibold text-slate-200 mt-2 truncate">{{ linkData.title }}</h3>
          <p v-if="linkData.description" class="text-xs text-slate-400 mt-0.5 line-clamp-2">{{ linkData.description }}</p>
        </div>

        <!-- Customer Form Inputs -->
        <form @submit.prevent="handleInitiatePayment" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Full Name <span class="text-rose-400">*</span>
            </label>
            <input
              v-model="customerForm.name"
              type="text"
              required
              placeholder="e.g. John Doe"
              class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Email Address <span class="text-rose-400">*</span>
            </label>
            <input
              v-model="customerForm.email"
              type="email"
              required
              placeholder="e.g. john@example.com"
              class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 transition"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Phone Number <span class="text-rose-400">*</span>
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400">+91</span>
              <input
                v-model="customerForm.phone"
                type="tel"
                required
                maxlength="10"
                placeholder="9876543210"
                class="w-full pl-12 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm font-mono focus:outline-none focus:border-brand-500 transition"
              />
            </div>
          </div>

          <!-- Error Alert Banner -->
          <div v-if="submitError" class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center space-x-2">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ submitError }}</span>
          </div>

          <!-- Pay CTA Button -->
          <button
            type="submit"
            :disabled="processing"
            class="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 via-blue-600 to-cyan-500 hover:from-brand-500 hover:to-cyan-400 shadow-lg shadow-brand-500/25 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 group"
          >
            <template v-if="processing">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Connecting Gateway...</span>
            </template>
            <template v-else>
              <svg class="w-4 h-4 text-cyan-200 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Proceed to Pay ₹{{ linkData.amount?.toLocaleString('en-IN') }}</span>
            </template>
          </button>
        </form>

        <!-- Supported Payment Methods & Security -->
        <div class="pt-4 border-t border-slate-800/80 text-center space-y-2.5">
          <div class="flex items-center justify-center space-x-3 text-slate-500 text-[11px] font-medium">
            <span>UPI (GPay / PhonePe / Paytm)</span>
            <span>&bull;</span>
            <span>Cards</span>
            <span>&bull;</span>
            <span>NetBanking</span>
          </div>
          <p class="text-[10px] text-slate-500">
            Powered by Razorpay &bull; Encrypted End-to-End &bull; Instant Confirmation
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const linkId = route.params.id as string

const loading = ref(true)
const processing = ref(false)
const errorMessage = ref('')
const submitError = ref('')
const paymentSuccess = ref(false)
const lastTxId = ref('')
const redirectTarget = ref('')

const linkData = ref<{
  id: string
  title: string
  description?: string
  amount: number
  currency: string
  keyId: string
} | null>(null)

const customerForm = ref({
  name: '',
  email: '',
  phone: ''
})

onMounted(async () => {
  await fetchLinkDetails()
  loadRazorpayScript()
})

async function fetchLinkDetails() {
  loading.value = true
  errorMessage.value = ''
  try {
    const res: any = await $fetch(`/api/pay/${linkId}/info`)
    if (res?.success && res.data) {
      linkData.value = res.data
    } else {
      errorMessage.value = 'Invalid payment link'
    }
  } catch (err: any) {
    errorMessage.value = err?.data?.statusMessage || err?.message || 'Payment link not found or inactive'
  } finally {
    loading.value = false
  }
}

function loadRazorpayScript() {
  if (typeof window !== 'undefined' && !(window as any).Razorpay) {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    document.body.appendChild(script)
  }
}

async function handleInitiatePayment() {
  submitError.value = ''
  if (!customerForm.value.name.trim()) {
    submitError.value = 'Please enter your name'
    return
  }
  if (!customerForm.value.email.trim() || !customerForm.value.email.includes('@')) {
    submitError.value = 'Please enter a valid email address'
    return
  }
  const cleanPhone = customerForm.value.phone.replace(/[^0-9]/g, '')
  if (cleanPhone.length < 10) {
    submitError.value = 'Please enter a valid 10-digit mobile number'
    return
  }

  processing.value = true

  try {
    // 1. Create order on backend
    const orderRes: any = await $fetch(`/api/pay/${linkId}/order`, {
      method: 'POST',
      body: {
        customer: {
          name: customerForm.value.name.trim(),
          email: customerForm.value.email.trim(),
          phone: cleanPhone
        }
      }
    })

    if (!orderRes?.success || !orderRes.data) {
      throw new Error('Failed to initiate payment session')
    }

    const { orderId, amountInPaise, keyId, isMock } = orderRes.data

    // If Mock/Sandbox mode without live Razorpay client
    if (isMock || !(window as any).Razorpay) {
      // Direct verify call for mock
      await verifyAndRedirect({
        razorpay_order_id: orderId,
        razorpay_payment_id: `pay_mock_${Date.now()}`
      })
      return
    }

    // 2. Open standard Razorpay Checkout
    const options = {
      key: keyId,
      amount: amountInPaise,
      currency: 'INR',
      name: 'RazorpayBullet Merchant',
      description: linkData.value?.title || 'Online Payment',
      order_id: orderId,
      prefill: {
        name: customerForm.value.name,
        email: customerForm.value.email,
        contact: `+91${cleanPhone}`
      },
      theme: {
        color: '#2563eb'
      },
      handler: async function (response: any) {
        await verifyAndRedirect(response)
      },
      modal: {
        ondismiss: function () {
          processing.value = false
        }
      }
    }

    const rzp = new (window as any).Razorpay(options)
    rzp.on('payment.failed', function (resp: any) {
      submitError.value = resp?.error?.description || 'Payment was unsuccessful. Please try again.'
      processing.value = false
    })
    rzp.open()
  } catch (err: any) {
    submitError.value = err?.data?.statusMessage || err?.message || 'Could not connect to payment gateway'
    processing.value = false
  }
}

async function verifyAndRedirect(paymentResponse: {
  razorpay_order_id: string
  razorpay_payment_id: string
  razorpay_signature?: string
}) {
  try {
    const verifyRes: any = await $fetch(`/api/pay/${linkId}/verify`, {
      method: 'POST',
      body: {
        ...paymentResponse,
        customer: {
          name: customerForm.value.name,
          email: customerForm.value.email,
          phone: customerForm.value.phone
        }
      }
    })

    if (verifyRes?.success) {
      paymentSuccess.value = true
      lastTxId.value = verifyRes.transactionId || paymentResponse.razorpay_payment_id
      redirectTarget.value = verifyRes.redirectUrl

      // Auto redirect customer to merchant's fallback URL after brief success indication
      setTimeout(() => {
        window.location.href = verifyRes.redirectUrl
      }, 1200)
    } else {
      throw new Error(verifyRes?.message || 'Payment verification failed')
    }
  } catch (err: any) {
    submitError.value = err?.data?.statusMessage || err?.message || 'Payment verification failed'
  } finally {
    processing.value = false
  }
}
</script>
