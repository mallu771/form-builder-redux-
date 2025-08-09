import React from 'react'
import { Box, Button } from '@mui/material'
import { FormSchema, FieldSchema } from '../../types/formTypes'
import FieldRenderer from './FieldRenderer'
import { evaluateDerived } from '../../utils/derivedEvaluator'
import { validateValue } from '../../utils/validators'

export default function FormPreview({ form }:{ form: FormSchema }){
  const [values, setValues] = React.useState<Record<string, any>>(() => {
    const obj: Record<string, any> = {}
    form.fields.forEach(f => obj[f.key] = f.defaultValue ?? (f.type === 'checkbox' ? false : ''))
    return obj
  })

  const [errors, setErrors] = React.useState<Record<string,string>>({})

  // compute derived fields whenever values change
  React.useEffect(()=>{
    form.fields.forEach(f => {
      if (f.derived?.isDerived) {
        const res = evaluateDerived(f.derived.expression, values)
        setValues(prev => ({ ...prev, [f.key]: res }))
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values])

  function handleChange(key: string, v: any){
    setValues(prev => ({ ...prev, [key]: v }))
  }

  function validate(): boolean {
    const next: Record<string,string> = {}
    form.fields.forEach(f => {
      const val = values[f.key]
      if (f.required && (val === '' || val === null || val === undefined)) next[f.key] = 'Required'
      const vErr = validateValue(val, f.validations ?? undefined)
      if (vErr) next[f.key] = vErr
    })
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function submit() {
    if (!validate()) return
    alert('Form is valid — submission simulated (not stored). Check console for values.')
    console.log('Submitted values', values)
  }

  return (
    <Box sx={{ display:'flex', flexDirection:'column', gap:2 }}>
      {form.fields.map((f: FieldSchema) => (
        <FieldRenderer key={f.id} field={f} value={values[f.key]} onChange={(v)=>handleChange(f.key, v)} error={errors[f.key]} />
      ))}
      <Button variant="contained" onClick={submit}>Submit</Button>
    </Box>
  )
}
