import React from 'react'
import { Box, Typography, FormControlLabel, Switch, TextField, Autocomplete } from '@mui/material'
import { DerivedConfig } from '../../types/formTypes'

export default function DerivedFieldEditor({ fieldKey, allFields, derived, onChange }:{
  fieldKey: string
  allFields: { key: string, id: string }[]
  derived?: DerivedConfig | null
  onChange: (d: DerivedConfig | null) => void
}){
  const [isDerived, setIsDerived] = React.useState(!!derived?.isDerived)
  const [parents, setParents] = React.useState<string[]>(derived?.parents ?? [])
  const [expr, setExpr] = React.useState<string>(derived?.expression ?? '')

  React.useEffect(()=>{
    if (!isDerived) onChange(null)
    else onChange({ isDerived: true, parents, expression: expr })
  }, [isDerived, parents, expr])

  const options = allFields.filter(f => f.key !== fieldKey).map(f => f.key)

  return (
    <Box>
      <Typography variant="subtitle1">Derived field</Typography>
      <FormControlLabel control={<Switch checked={isDerived} onChange={e=>setIsDerived(e.target.checked)} />} label="Is Derived" />
      {isDerived && (
        <Box sx={{ display:'flex', flexDirection:'column', gap:1, mt:1 }}>
          <Autocomplete multiple options={options} value={parents} onChange={(e,v)=>setParents(v as string[])} renderInput={(params)=> <TextField {...params} label="Parent field keys" helperText="Select parents that this derived depends on" />} />
          <TextField label="Expression (JS body)" multiline minRows={3} value={expr} onChange={e=>setExpr(e.target.value)} helperText={`Use values object: e.g. return values.dob ? Math.floor((Date.now()-new Date(values.dob))/(365.25*24*60*60*1000)) : ''`} />
        </Box>
      )}
    </Box>
  )
}
