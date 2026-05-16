'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ChevronDown, Loader2 } from 'lucide-react'

// ─── Schema (mirrors the server-side schema in /api/contact/route.ts) ─────────
const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  organisation: z.string().optional(),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  enquiryType: z.string().min(1, 'Please select a nature of enquiry'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type FormValues = z.infer<typeof schema>

const ENQUIRY_TYPES = [
  'Investment Opportunity',
  'Partnership and Joint Venture',
  'Consulting and Advisory',
  'General Enquiry',
  'Media and Press',
  'Other',
] as const

// ─── Shared sub-components ───────────────────────────────────────────────────
function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label
      className="block font-heading font-bold uppercase text-charcoal text-xs mb-2"
      style={{ letterSpacing: '0.05em' }}
    >
      {children}
      {required && (
        <span className="text-sunset-gold ml-0.5" aria-hidden="true">
          *
        </span>
      )}
    </label>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return (
    <p className="text-red-500 text-xs mt-1" role="alert">
      {message}
    </p>
  )
}

function inputCls(hasError: boolean): string {
  return `field-input${hasError ? ' has-error' : ''}`
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error ?? 'Something went wrong. Please try again.')
      setIsSuccess(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="bg-white"
      style={{ paddingTop: 'clamp(60px, 8vw, 120px)', paddingBottom: 'clamp(60px, 8vw, 120px)' }}
    >
      <div className="max-w-[720px] mx-auto px-6 md:px-8">
        {/* Eyebrow */}
        <p className="eyebrow mb-5">GET IN TOUCH</p>

        {/* Section headline */}
        <h2
          className="font-heading font-bold text-royal-blue mb-14"
          style={{ fontSize: 'clamp(32px, 3.8vw, 48px)', lineHeight: 1.1 }}
        >
          Let&apos;s Start a Conversation
        </h2>

        {isSuccess ? (
          <div className="py-10" role="status">
            <p
              className="font-heading font-bold text-royal-blue leading-relaxed"
              style={{ fontSize: 'clamp(18px, 2.2vw, 22px)' }}
            >
              Thank you. We will respond to your message within 48 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Global error */}
            {submitError && (
              <div
                className="mb-8 pl-4 py-3 border-l-4 border-red-500 bg-red-50"
                role="alert"
              >
                <p className="font-body text-red-600 text-sm">{submitError}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              {/* Full Name */}
              <div>
                <Label required>Full Name</Label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className={inputCls(!!errors.fullName)}
                  aria-required="true"
                  aria-invalid={!!errors.fullName}
                  {...register('fullName')}
                />
                <FieldError message={errors.fullName?.message} />
              </div>

              {/* Organisation */}
              <div>
                <Label>Organisation / Company</Label>
                <input
                  type="text"
                  placeholder="Your organisation (optional)"
                  className={inputCls(false)}
                  {...register('organisation')}
                />
              </div>

              {/* Email */}
              <div>
                <Label required>Email Address</Label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className={inputCls(!!errors.email)}
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  {...register('email')}
                />
                <FieldError message={errors.email?.message} />
              </div>

              {/* Phone */}
              <div>
                <Label>Phone Number</Label>
                <input
                  type="tel"
                  placeholder="+233 XXX XXX XXX (optional)"
                  className={inputCls(false)}
                  {...register('phone')}
                />
              </div>

              {/* Nature of Enquiry — full width */}
              <div className="md:col-span-2">
                <Label required>Nature of Enquiry</Label>
                <div className="relative">
                  <select
                    className={inputCls(!!errors.enquiryType)}
                    aria-required="true"
                    aria-invalid={!!errors.enquiryType}
                    defaultValue=""
                    {...register('enquiryType')}
                  >
                    <option value="" disabled>
                      Select nature of enquiry
                    </option>
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="absolute right-0 top-1/2 -translate-y-1/2 text-royal-blue pointer-events-none"
                    width={16}
                    height={16}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <FieldError message={errors.enquiryType?.message} />
              </div>

              {/* Message — full width */}
              <div className="md:col-span-2">
                <Label required>Message</Label>
                <textarea
                  rows={5}
                  placeholder="Tell us what is on your mind."
                  className={`${inputCls(!!errors.message)} resize-none`}
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  {...register('message')}
                />
                <FieldError message={errors.message?.message} />
              </div>
            </div>

            {/* Submit row */}
            <div className="mt-12 flex flex-col items-stretch md:items-end gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className={[
                  'w-full md:w-auto',
                  'font-heading font-bold uppercase',
                  'bg-sunset-gold text-royal-blue',
                  'px-10 py-4',
                  'transition-all duration-200',
                  'hover:bg-royal-blue hover:text-sunset-gold',
                  'disabled:opacity-60 disabled:cursor-not-allowed',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue focus-visible:ring-offset-2',
                ].join(' ')}
                style={{ letterSpacing: '0.06em', fontSize: 13, minWidth: 180 }}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="animate-spin" width={15} height={15} aria-hidden="true" />
                    SENDING...
                  </span>
                ) : (
                  'SEND MESSAGE'
                )}
              </button>

              <p
                className="font-body italic text-center md:text-right"
                style={{ fontSize: 14, color: 'rgba(0,0,0,0.55)' }}
              >
                We respond to every message within 48 hours.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
