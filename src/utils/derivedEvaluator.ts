export function evaluateDerived(expression: string | undefined, values: Record<string, any>) {
  if (!expression) return ''
  try {
    const fn = new Function('values', `
      ${expression}
    `)
    return fn(values)
  } catch (e) {
    console.error('Derived eval error', e)
    return ''
  }
}
