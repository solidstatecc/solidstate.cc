// Shared client and server rules for catalog submissions.
// The form uses this for fast feedback. The API never trusts that it ran.

export type SubmissionInput = {
  submitter_name?: string
  submitter_email?: string
  skill_name?: string
  short_description?: string
  long_description?: string
  version?: string
  category?: string
  install_command?: string
  platforms?: string[]
  repo_url?: string | null
  docs_url?: string | null
  pricing_model?: string
  price_usd?: number | null
  tags?: string[]
}

export type FieldErrors = Partial<Record<keyof SubmissionInput, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : ""
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === "http:" || url.protocol === "https:"
  } catch {
    return false
  }
}

export function validateSubmission(input: SubmissionInput): FieldErrors {
  const errors: FieldErrors = {}

  if (!str(input.submitter_name)) errors.submitter_name = "Add your name or handle."
  const email = str(input.submitter_email)
  if (!email) errors.submitter_email = "Add an email address."
  else if (!EMAIL.test(email)) errors.submitter_email = "Use a valid email address."

  if (!str(input.skill_name)) errors.skill_name = "Add the skill name."
  if (!str(input.short_description)) errors.short_description = "Add a short description."
  if (!str(input.long_description)) errors.long_description = "Add a long description."
  if (!str(input.version)) errors.version = "Add a version."
  if (!str(input.category)) errors.category = "Pick a category."
  if (!str(input.install_command)) errors.install_command = "Add an install command."

  if (!Array.isArray(input.platforms) || input.platforms.length === 0) {
    errors.platforms = "Pick at least one compatible platform."
  }

  const repo = str(input.repo_url)
  if (repo && !isHttpUrl(repo)) errors.repo_url = "Use a full http or https repository URL."
  const docs = str(input.docs_url)
  if (docs && !isHttpUrl(docs)) errors.docs_url = "Use a full http or https documentation URL."

  const pricing = str(input.pricing_model) || "free"
  if (pricing !== "free" && pricing !== "paid") {
    errors.pricing_model = "Pick free or paid."
  }
  if (pricing === "paid") {
    const price = input.price_usd
    if (typeof price !== "number" || !Number.isFinite(price) || price < 1) {
      errors.price_usd = "Paid skills need a price of at least 1 USD."
    }
  }

  return errors
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.keys(errors).length > 0
}
