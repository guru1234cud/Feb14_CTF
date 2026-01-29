'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'

// Form validation schema
const registrationSchema = z.object({
  teamName: z.string()
    .min(3, 'Team name must be at least 3 characters')
    .max(50, 'Team name must be less than 50 characters'),
  email: z.string()
    .email('Please enter a valid email address'),
  organization: z.string().optional(),
  teamSize: z.number()
    .int()
    .min(1, 'Team must have at least 1 member')
    .max(4, 'Team can have maximum 4 members'),
})

type RegistrationFormData = z.infer<typeof registrationSchema>

interface RegistrationFormProps {
  onClose?: () => void
}

export const RegistrationForm = ({ onClose }: RegistrationFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      teamSize: 1,
    },
  })

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Registration failed')
      }

      // Success!
      setSubmitSuccess(true)
      reset()

      // Auto-close after 3 seconds
      setTimeout(() => {
        if (onClose) onClose()
      }, 3000)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-dusty-white/10 backdrop-blur-md rounded-lg p-8 shadow-xl text-center"
      >
        <div className="text-6xl mb-4">🎉</div>
        <h3 className="text-2xl font-display text-dusty-white mb-2">
          Registration Successful!
        </h3>
        <p className="text-dusty-white/80">
          Check your email for confirmation details.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-dusty-white/10 backdrop-blur-md rounded-lg p-8 shadow-xl"
    >
      <h3 className="text-2xl font-display text-dusty-white mb-6 text-center">
        Join the Journey
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Team Name */}
        <div>
          <label htmlFor="teamName" className="block text-dusty-white mb-2 font-body">
            Team Name <span className="text-cotton-candy">*</span>
          </label>
          <input
            id="teamName"
            type="text"
            {...register('teamName')}
            className="w-full px-4 py-3 bg-dusty-white/20 border border-dusty-white/30 rounded-lg text-dusty-white placeholder-dusty-white/50 focus:outline-none focus:ring-2 focus:ring-cotton-candy"
            placeholder="Enter your team name"
          />
          {errors.teamName && (
            <p className="mt-1 text-sm text-cotton-candy">{errors.teamName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-dusty-white mb-2 font-body">
            Email <span className="text-cotton-candy">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="w-full px-4 py-3 bg-dusty-white/20 border border-dusty-white/30 rounded-lg text-dusty-white placeholder-dusty-white/50 focus:outline-none focus:ring-2 focus:ring-cotton-candy"
            placeholder="team@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-cotton-candy">{errors.email.message}</p>
          )}
        </div>

        {/* Organization (Optional) */}
        <div>
          <label htmlFor="organization" className="block text-dusty-white mb-2 font-body">
            University / Organization
          </label>
          <input
            id="organization"
            type="text"
            {...register('organization')}
            className="w-full px-4 py-3 bg-dusty-white/20 border border-dusty-white/30 rounded-lg text-dusty-white placeholder-dusty-white/50 focus:outline-none focus:ring-2 focus:ring-cotton-candy"
            placeholder="Optional"
          />
        </div>

        {/* Team Size */}
        <div>
          <label htmlFor="teamSize" className="block text-dusty-white mb-2 font-body">
            Team Size <span className="text-cotton-candy">*</span>
          </label>
          <select
            id="teamSize"
            {...register('teamSize', { valueAsNumber: true })}
            className="w-full px-4 py-3 bg-dusty-white/20 border border-dusty-white/30 rounded-lg text-dusty-white focus:outline-none focus:ring-2 focus:ring-cotton-candy"
          >
            <option value={1}>1 member</option>
            <option value={2}>2 members</option>
            <option value={3}>3 members</option>
            <option value={4}>4 members</option>
          </select>
          {errors.teamSize && (
            <p className="mt-1 text-sm text-cotton-candy">{errors.teamSize.message}</p>
          )}
        </div>

        {/* Submit Error */}
        {submitError && (
          <div className="p-3 bg-cotton-candy/20 border border-cotton-candy rounded-lg">
            <p className="text-sm text-dusty-white">{submitError}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-6 py-3 bg-garnet text-dusty-white font-display rounded-lg shadow-lg hover:bg-garnet/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isSubmitting ? 'Submitting...' : 'Register Team'}
        </button>

        {/* Close button */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="w-full text-dusty-white/60 hover:text-dusty-white text-sm underline"
          >
            Close
          </button>
        )}
      </form>
    </motion.div>
  )
}
