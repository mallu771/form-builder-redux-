import React from 'react'
import { FieldSchema } from '../../types/formTypes'
import { TextField, Checkbox, FormControlLabel, RadioGroup, Radio, Select, MenuItem, InputLabel, FormControl, FormHelperText } from '@mui/material'
import { format } from 'date-fns'

export default function FieldRenderer({ field, value, onChange, error }:{
  field: FieldSchema
  value: any
  onChange: (v:any)=>void
  error?: string
}){
  switch(field.type){
    case 'text':
    case 'number':
    case 'textarea':
      return (
        <TextField label={field.label} type={field.type === 'number' ? 'number' : 'text'} multiline={field.type === 'textarea'} value={value ?? ''} onChange={e=>onChange(e.target.value)} helperText={error} error={!!error} fullWidth />
      )
    case 'select':
      return (
        <FormControl fullWidth error={!!error}>
          <InputLabel>{field.label}</InputLabel>
          <Select value={value ?? ''} label={field.label} onChange={e=>onChange((e.target as any).value)}>
            {(field.options||[]).map(opt=> <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
          </Select>
          {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
      )
    case 'radio':
      return (
        <FormControl error={!!error}>
          <RadioGroup value={value ?? ''} onChange={e=>onChange((e.target as any).value)}>
            {(field.options||[]).map(opt=> <FormControlLabel key={opt} value={opt} control={<Radio/>} label={opt} />)}
          </RadioGroup>
          {error && <FormHelperText>{error}</FormHelperText>}
        </FormControl>
      )
    case 'checkbox':
      return <FormControlLabel control={<Checkbox checked={!!value} onChange={e=>onChange(e.target.checked)} />} label={field.label} />
    case 'date':
      return <TextField type="date" value={value ? format(new Date(value),'yyyy-MM-dd') : ''} onChange={e=>onChange(e.target.value)} label={field.label} InputLabelProps={{ shrink:true }} />
    default:
      return null
  }
}
