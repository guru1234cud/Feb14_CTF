import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Validation schema (matches frontend)
const registrationSchema = z.object({
  teamName: z.string().min(3).max(50),
  email: z.string().email(),
  organization: z.string().optional(),
  teamSize: z.number().int().min(1).max(4),
})

/**
 * POST /api/register
 * Handles team registration for Valentine's Day CTF
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validatedData = registrationSchema.parse(body)

    // TODO: Save to database
    // Example: await db.registrations.create({ data: validatedData })

    // TODO: Send confirmation email
    // Example: await sendEmail({ to: validatedData.email, ... })

    // For now, just log it (you'll replace this with actual database logic)
    console.log('Registration received:', validatedData)

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    return NextResponse.json(
      {
        success: true,
        message: 'Registration successful! Check your email for confirmation.',
        data: {
          teamName: validatedData.teamName,
          email: validatedData.email,
        }
      },
      { status: 201 }
    )
  } catch (error) {
    // Validation error
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: error.errors
        },
        { status: 400 }
      )
    }

    // Generic error
    console.error('Registration error:', error)
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error. Please try again.'
      },
      { status: 500 }
    )
  }
}

/**
 * GET /api/register
 * Optional: Return registration stats or info
 */
export async function GET() {
  return NextResponse.json({
    message: 'Valentine\'s Day CTF Registration API',
    eventDate: '2026-02-14',
    registrationOpen: true,
  })
}
