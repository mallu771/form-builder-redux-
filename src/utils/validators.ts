import { ValidationRules } from '../types/formTypes'
export function validateValue(value: any, rules?: ValidationRules) {
  if (!rules) return null

  if (rules.notEmpty && (value === null || value === undefined || String(value).trim() === ''))
    return 'Must not be empty'

  if (typeof value === 'string') {
    if (rules.minLength && value.length < rules.minLength)
      return `Minimum length ${rules.minLength}`
    if (rules.maxLength && value.length > rules.maxLength)
      return `Maximum length ${rules.maxLength}`
    if (rules.isEmail && value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))
      return 'Invalid email'
    if (
      rules.passwordRule &&
      value &&
      !(value.length >= 8 && /\d/.test(value))
    )
      return 'Password must be >=8 chars and include a number'
  }

  if (typeof value === 'number') {
    // Use your fixed min and max here instead of rules.min/rules.max:
    if (value < 6) return 'Minimum 6'
    if (value > 10) return 'Maximum 10'
  }

  return null
}
