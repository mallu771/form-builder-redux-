import { FormSchema } from '../types/formTypes'

const KEY = 'fb_forms_v1'

export function loadAllForms(): FormSchema[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw) as FormSchema[]
  } catch (e) {
    console.error('loadAllForms error', e)
    return []
  }
}

export function saveFormSchema(form: FormSchema) {
  const list = loadAllForms()
  const idx = list.findIndex(f => f.id === form.id)
  if (idx >= 0) list[idx] = form
  else list.unshift(form)
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function deleteFormSchema(id: string) {
  const list = loadAllForms().filter(f => f.id !== id)
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function loadFormById(id: string): FormSchema | null {
  return loadAllForms().find(f => f.id === id) ?? null
}
