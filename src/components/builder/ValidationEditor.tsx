import React from 'react'
import { Box, FormControlLabel, Switch, TextField, Typography } from '@mui/material'
import { ValidationRules } from '../../types/formTypes'

export default function ValidationEditor({ validations, onChange }:{ validations?: ValidationRules, onChange: (v?: ValidationRules)=>void }){
  const [local, setLocal] = React.useState<ValidationRules>({ ...(validations || {}) })

  React.useEffect(()=> onChange(local), [local])

  return (
    <Box>
      <Typography variant="subtitle1">Validations</Typography>
      <Box sx={{ display:'flex', gap:1, flexWrap:'wrap', mt:1 }}>
        <FormControlLabel control={<Switch checked={!!local.notEmpty} onChange={e=>setLocal({...local, notEmpty: e.target.checked})} />} label="Not empty" />
        <TextField type="number" label="Min length" value={local.minLength ?? ''} onChange={e=>setLocal({...local, minLength: e.target.value ? Number(e.target.value) : undefined})} sx={{ width:150 }} />
        <TextField type="number" label="Max length" value={local.maxLength ?? ''} onChange={e=>setLocal({...local, maxLength: e.target.value ? Number(e.target.value) : undefined})} sx={{ width:150 }} />
        <FormControlLabel control={<Switch checked={!!local.isEmail} onChange={e=>setLocal({...local, isEmail: e.target.checked})} />} label="Email format" />
        <FormControlLabel control={<Switch checked={!!local.passwordRule} onChange={e=>setLocal({...local, passwordRule: e.target.checked})} />} label="Password rule (min8 + number)" />
      </Box>
    </Box>
  )
}
