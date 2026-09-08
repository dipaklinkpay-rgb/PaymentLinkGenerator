import { initializeApp, getApps, cert } from 'firebase-admin/app'
import { getFirestore, type Firestore } from 'firebase-admin/firestore'
import fs from 'fs'
import path from 'path'

export interface ConstantPaymentLink {
  id: string
  title: string
  description?: string
  amount: number // in INR (e.g. 500)
  amountInPaise: number // in Paise (e.g. 50000)
  currency: string
  redirectUrl: string // Custom redirect URL set by the merchant
  fallbackUrl?: string // alias for backwards compatibility
  status: 'active' | 'archived'
  createdAt: string
  updatedAt: string
  totalRevenue: number // sum of INR collected
  paymentCount: number // number of successful payments
}

export interface PaymentTransaction {
  id: string
  linkId: string
  linkTitle: string
  amount: number // in INR
  amountInPaise: number
  currency: string
  customer: {
    name: string
    email: string
    phone: string
  }
  razorpayOrderId?: string
  razorpayPaymentId?: string
  razorpaySignature?: string
  status: 'created' | 'paid' | 'failed'
  redirectUrl: string
  createdAt: string
  paidAt?: string
}

// Backwards compatibility alias
export type PaymentLinkRecord = ConstantPaymentLink & {
  shortUrl?: string
  customer?: any
  notify?: any
  notes?: Record<string, string>
  isMock?: boolean
}

// In-memory fallback stores for local testing without Firebase
const linksStore = new Map<string, ConstantPaymentLink>()
const transactionsStore = new Map<string, PaymentTransaction>()

const DATA_DIR = path.resolve(process.cwd(), '.data')
const LINKS_DATA_FILE = path.join(DATA_DIR, 'constant_links.json')
const TX_DATA_FILE = path.join(DATA_DIR, 'transactions.json')

function loadLocalStore() {
  try {
    if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
      return
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true })
    }
    if (fs.existsSync(LINKS_DATA_FILE)) {
      const content = fs.readFileSync(LINKS_DATA_FILE, 'utf-8')
      const items: ConstantPaymentLink[] = JSON.parse(content)
      for (const item of items) {
        linksStore.set(item.id, item)
      }
    }
    if (fs.existsSync(TX_DATA_FILE)) {
      const content = fs.readFileSync(TX_DATA_FILE, 'utf-8')
      const txs: PaymentTransaction[] = JSON.parse(content)
      for (const tx of txs) {
        transactionsStore.set(tx.id, tx)
      }
    }
  } catch (err) {
    console.warn('⚠️ [LocalStore] Could not load local cache file:', err)
  }
}

function saveLocalStoreToFile() {
  try {
    if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
      return
    }
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true })
    }
    fs.writeFileSync(LINKS_DATA_FILE, JSON.stringify(Array.from(linksStore.values()), null, 2), 'utf-8')
    fs.writeFileSync(TX_DATA_FILE, JSON.stringify(Array.from(transactionsStore.values()), null, 2), 'utf-8')
  } catch (err) {
    console.warn('⚠️ [LocalStore] Could not persist to local cache file:', err)
  }
}

// Load existing data at startup
loadLocalStore()

let firestoreInstance: Firestore | null = null
let isFirebaseInitialized = false

export function getFirestoreDB(): Firestore | null {
  if (firestoreInstance) return firestoreInstance

  const config = useRuntimeConfig()
  const projectId = ((config.firebaseProjectId || process.env.FIREBASE_PROJECT_ID || process.env.NUXT_FIREBASE_PROJECT_ID) as string || '').trim()
  const clientEmail = ((config.firebaseClientEmail || process.env.FIREBASE_CLIENT_EMAIL || process.env.NUXT_FIREBASE_CLIENT_EMAIL) as string || '').trim()
  const rawPrivateKey = ((config.firebasePrivateKey || process.env.FIREBASE_PRIVATE_KEY || process.env.NUXT_FIREBASE_PRIVATE_KEY) as string || '').trim()

  if (projectId && clientEmail && rawPrivateKey) {
    try {
      if (!getApps().length) {
        let cleanKey = rawPrivateKey
        if ((cleanKey.startsWith('"') && cleanKey.endsWith('"')) || (cleanKey.startsWith("'") && cleanKey.endsWith("'"))) {
          cleanKey = cleanKey.slice(1, -1)
        }
        cleanKey = cleanKey.replace(/\\n/g, '\n').replace(/\r\n/g, '\n')

        initializeApp({
          credential: cert({
            projectId,
            clientEmail,
            privateKey: cleanKey
          })
        })
      }
      firestoreInstance = getFirestore()
      isFirebaseInitialized = true
      console.log('⚡ [Firebase] Connected to live Cloud Firestore:', projectId)
      return firestoreInstance
    } catch (err) {
      console.error('❌ [Firebase] Initialization failed:', err)
      return null
    }
  }

  return null
}

export function isFirestoreActive(): boolean {
  getFirestoreDB()
  return isFirebaseInitialized
}

const COLLECTION_LINKS = 'payment_links'
const COLLECTION_TX = 'transactions'

/**
 * Save or insert a constant payment link
 */
export async function saveConstantLink(record: ConstantPaymentLink): Promise<ConstantPaymentLink> {
  const db = getFirestoreDB()

  if (db) {
    try {
      await db.collection(COLLECTION_LINKS).doc(record.id).set(record, { merge: true })
      return record
    } catch (err) {
      console.error('❌ [Firebase] Error saving constant link to Firestore:', err)
    }
  }

  linksStore.set(record.id, record)
  saveLocalStoreToFile()
  return record
}

/**
 * Get all constant payment links
 */
export async function getAllConstantLinks(): Promise<ConstantPaymentLink[]> {
  const db = getFirestoreDB()

  if (db) {
    try {
      const snapshot = await db.collection(COLLECTION_LINKS)
        .orderBy('createdAt', 'desc')
        .get()

      if (!snapshot.empty) {
        const records: ConstantPaymentLink[] = []
        snapshot.forEach(doc => {
          const data = doc.data() as any
          records.push({
            id: doc.id,
            title: data.title || data.description || 'Payment Link',
            description: data.description || '',
            amount: Number(data.amount) || 0,
            amountInPaise: Number(data.amountInPaise) || (Number(data.amount) * 100) || 0,
            currency: data.currency || 'INR',
            redirectUrl: data.redirectUrl || data.fallbackUrl || '',
            fallbackUrl: data.redirectUrl || data.fallbackUrl || '',
            status: data.status === 'archived' ? 'archived' : 'active',
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: data.updatedAt || data.createdAt || new Date().toISOString(),
            totalRevenue: Number(data.totalRevenue) || 0,
            paymentCount: Number(data.paymentCount) || 0
          })
        })
        return records
      }
    } catch (err) {
      console.error('⚠️ [Firebase] Error reading constant links from Firestore, falling back:', err)
    }
  }

  loadLocalStore()
  return Array.from(linksStore.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

/**
 * Find constant payment link by ID or slug
 */
export async function getConstantLinkById(id: string): Promise<ConstantPaymentLink | null> {
  const db = getFirestoreDB()

  if (db) {
    try {
      const doc = await db.collection(COLLECTION_LINKS).doc(id).get()
      if (doc.exists) {
        const data = doc.data() as any
        return {
          id: doc.id,
          title: data.title || data.description || 'Payment Link',
          description: data.description || '',
          amount: Number(data.amount) || 0,
          amountInPaise: Number(data.amountInPaise) || (Number(data.amount) * 100) || 0,
          currency: data.currency || 'INR',
          redirectUrl: data.redirectUrl || data.fallbackUrl || '',
          fallbackUrl: data.redirectUrl || data.fallbackUrl || '',
          status: data.status === 'archived' ? 'archived' : 'active',
          createdAt: data.createdAt || new Date().toISOString(),
          updatedAt: data.updatedAt || data.createdAt || new Date().toISOString(),
          totalRevenue: Number(data.totalRevenue) || 0,
          paymentCount: Number(data.paymentCount) || 0
        }
      }
    } catch (err) {
      console.error('❌ [Firebase] Error fetching constant link by ID:', err)
    }
  }

  loadLocalStore()
  return linksStore.get(id) || null
}

/**
 * Delete a constant payment link
 */
export async function deleteConstantLink(id: string): Promise<boolean> {
  const db = getFirestoreDB()

  if (db) {
    try {
      await db.collection(COLLECTION_LINKS).doc(id).delete()
    } catch (err) {
      console.error('❌ [Firebase] Error deleting constant link from Firestore:', err)
    }
  }

  linksStore.delete(id)
  saveLocalStoreToFile()
  return true
}

/**
 * Record a successful customer transaction and increment the constant link stats
 */
export async function recordPaymentTransaction(tx: PaymentTransaction): Promise<PaymentTransaction> {
  const db = getFirestoreDB()

  if (db) {
    try {
      // 1. Save transaction in transactions collection
      await db.collection(COLLECTION_TX).doc(tx.id).set(tx)

      // 2. Increment stats on the constant link doc
      if (tx.status === 'paid' && tx.linkId) {
        const linkRef = db.collection(COLLECTION_LINKS).doc(tx.linkId)
        const linkDoc = await linkRef.get()
        if (linkDoc.exists) {
          const currentData = linkDoc.data() as any
          const newRevenue = (Number(currentData.totalRevenue) || 0) + tx.amount
          const newCount = (Number(currentData.paymentCount) || 0) + 1
          await linkRef.update({
            totalRevenue: newRevenue,
            paymentCount: newCount,
            updatedAt: new Date().toISOString()
          })
        }
      }
      return tx
    } catch (err) {
      console.error('❌ [Firebase] Error recording transaction to Firestore:', err)
    }
  }

  transactionsStore.set(tx.id, tx)
  if (tx.status === 'paid' && tx.linkId && linksStore.has(tx.linkId)) {
    const link = linksStore.get(tx.linkId)!
    link.totalRevenue = (link.totalRevenue || 0) + tx.amount
    link.paymentCount = (link.paymentCount || 0) + 1
    link.updatedAt = new Date().toISOString()
    linksStore.set(tx.linkId, link)
  }
  saveLocalStoreToFile()
  return tx
}

/**
 * Get all transactions for a specific constant link
 */
export async function getTransactionsByLinkId(linkId: string): Promise<PaymentTransaction[]> {
  const db = getFirestoreDB()

  if (db) {
    try {
      // Query by linkId without orderBy to avoid requiring a composite index in Firestore
      const snapshot = await db.collection(COLLECTION_TX)
        .where('linkId', '==', linkId)
        .get()

      if (!snapshot.empty) {
        const records: PaymentTransaction[] = []
        snapshot.forEach(doc => {
          records.push(doc.data() as PaymentTransaction)
        })
        return records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      }
      return []
    } catch (err) {
      console.error('⚠️ [Firebase] Error reading transactions by linkId:', err)
    }
  }

  loadLocalStore()
  return Array.from(transactionsStore.values())
    .filter(tx => tx.linkId === linkId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

/**
 * Get all transactions across all links
 */
export async function getAllTransactions(): Promise<PaymentTransaction[]> {
  const db = getFirestoreDB()

  if (db) {
    try {
      const snapshot = await db.collection(COLLECTION_TX).get()

      if (!snapshot.empty) {
        const records: PaymentTransaction[] = []
        snapshot.forEach(doc => {
          records.push(doc.data() as PaymentTransaction)
        })
        return records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      }
      return []
    } catch (err) {
      console.error('⚠️ [Firebase] Error reading all transactions:', err)
    }
  }

  loadLocalStore()
  return Array.from(transactionsStore.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

// Backwards compatibility helper functions
export async function savePaymentLink(record: any) {
  return saveConstantLink({
    id: record.id,
    title: record.description || record.title || 'Payment Link',
    description: record.description || '',
    amount: record.amount,
    amountInPaise: record.amountInPaise || (record.amount * 100),
    currency: record.currency || 'INR',
    redirectUrl: record.fallbackUrl || record.redirectUrl || '',
    fallbackUrl: record.fallbackUrl || record.redirectUrl || '',
    status: record.status === 'archived' ? 'archived' : 'active',
    createdAt: record.createdAt || new Date().toISOString(),
    updatedAt: record.updatedAt || new Date().toISOString(),
    totalRevenue: record.totalRevenue || 0,
    paymentCount: record.paymentCount || 0
  })
}

export async function getAllPaymentLinks() {
  return getAllConstantLinks()
}

export async function getPaymentLinkById(id: string) {
  return getConstantLinkById(id)
}
