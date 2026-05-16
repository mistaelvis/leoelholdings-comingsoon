import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  organisation: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  enquiryType: z.enum(
    [
      'Investment Opportunity',
      'Partnership and Joint Venture',
      'Consulting and Advisory',
      'General Enquiry',
      'Media and Press',
      'Other',
    ],
    { errorMap: () => ({ message: 'Please select a nature of enquiry' }) }
  ),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

// Simple in-memory rate limiter (per serverless instance).
// For multi-instance production deployments, replace with Upstash Redis:
// https://upstash.com/docs/redis/sdks/ratelimit-ts/overview
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()
const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_REQUESTS = 5

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitStore.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }

  if (entry.count >= MAX_REQUESTS) return true

  entry.count++
  return false
}

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

function buildEmailText(data: z.infer<typeof contactSchema>): string {
  return [
    'New Contact Enquiry — Leoel Holdings',
    '='.repeat(45),
    '',
    `Nature of Enquiry : ${data.enquiryType}`,
    '',
    'Contact Details',
    '-'.repeat(30),
    `Full Name         : ${data.fullName}`,
    `Organisation      : ${data.organisation || 'Not provided'}`,
    `Email             : ${data.email}`,
    `Phone             : ${data.phone || 'Not provided'}`,
    '',
    'Message',
    '-'.repeat(30),
    data.message,
    '',
    '='.repeat(45),
    'Submitted via the Leoel Holdings website contact form.',
  ].join('\n')
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed.', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const data = parsed.data

  try {
    await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ??
        'Leoel Holdings <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL_TO ?? 'hello@leoelholdings.com'],
      replyTo: data.email,
      subject: `[${data.enquiryType}] Message from ${data.fullName}`,
      text: buildEmailText(data),
    })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('[contact/route] Resend error:', err)
    return NextResponse.json(
      { error: 'Failed to send your message. Please try again.' },
      { status: 500 }
    )
  }
}
