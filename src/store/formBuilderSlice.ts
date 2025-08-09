import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit'
import { FieldSchema, FieldType, FormSchema } from '../types/formTypes'
import { loadAllForms } from '../utils/localStorage'

interface FormBuilderState {
  currentForm: FormSchema
  savedForms: FormSchema[]
}

const emptyForm = (): FormSchema => ({
  id: nanoid(),
  name: 'Untitled form',
  createdAt: new Date().toISOString(),
  fields: []
})

const initialState: FormBuilderState = {
  currentForm: emptyForm(),
  savedForms: loadAllForms()
}

const slice = createSlice({
  name: 'formBuilder',
  initialState,
  reducers: {
    setFormName(state, action: PayloadAction<string>) {
      state.currentForm.name = action.payload
    },
    resetCurrentForm(state) {
      state.currentForm = emptyForm()
    },
    loadFormToEditor(state, action: PayloadAction<FormSchema>) {
      state.currentForm = { ...action.payload }
    },
    addField(state, action: PayloadAction<FieldType>) {
      const type = action.payload
      const id = nanoid()
      const key = `f_${id.slice(0,8)}`
      const newField: FieldSchema = {
        id,
        key,
        type,
        label: `${type} field`,
        required: false,
        defaultValue: type === 'checkbox' ? false : '',
        options: type === 'select' || type === 'radio' ? ['Option 1','Option 2'] : undefined,
        validations: null,
        derived: null
      }
      state.currentForm.fields.push(newField)
    },
    updateField(state, action: PayloadAction<{ id: string; patch: Partial<FieldSchema> }>) {
      const { id, patch } = action.payload
      state.currentForm.fields = state.currentForm.fields.map(f => f.id === id ? { ...f, ...patch } : f)
    },
    deleteField(state, action: PayloadAction<string>) {
      state.currentForm.fields = state.currentForm.fields.filter(f => f.id !== action.payload)
    },
    reorderFields(state, action: PayloadAction<{ from: number; to: number }>) {
      const { from, to } = action.payload
      const arr = [...state.currentForm.fields]
      if (from < 0 || from >= arr.length || to < 0 || to >= arr.length) return
      const [moved] = arr.splice(from,1)
      arr.splice(to,0,moved)
      state.currentForm.fields = arr
    },
    setSavedForms(state, action: PayloadAction<FormSchema[]>) {
      state.savedForms = action.payload
    },
    replaceSavedForm(state, action: PayloadAction<FormSchema>) {
      const form = action.payload
      const idx = state.savedForms.findIndex(f => f.id === form.id)
      if (idx >= 0) state.savedForms[idx] = form
      else state.savedForms.unshift(form)
    }
  }
})

export const {
  setFormName,
  resetCurrentForm,
  loadFormToEditor,
  addField,
  updateField,
  deleteField,
  reorderFields,
  setSavedForms,
  replaceSavedForm
} = slice.actions

export default slice.reducer
