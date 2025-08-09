import React from 'react'
import { Dialog, DialogTitle, DialogContent, TextField, DialogActions, Button, FormControlLabel, Switch, Box, MenuItem } from '@mui/material'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { useAppDispatch } from '../../hooks'
import { updateField } from '../../store/formBuilderSlice'
import ValidationEditor from './ValidationEditor'
import DerivedFieldEditor from './DerivedFieldEditor'
import { FieldSchema } from '../../types/formTypes'
import { FieldType } from '../../types/formTypes'

const fieldTypes: { label: string; value: FieldType }[] = [
  { label: 'Text', value: 'text' },
  { label: 'Number', value: 'number' },
  { label: 'Textarea', value: 'textarea' },
  { label: 'Select', value: 'select' },
  { label: 'Radio', value: 'radio' },
  { label: 'Checkbox', value: 'checkbox' },
  { label: 'Date', value: 'date' }
]

export default function FieldEditor({ fieldId, onClose }: { fieldId: string, onClose: ()=>void }){
   const allFields = useSelector((s: RootState) => s.formBuilder.currentForm.fields)
  const field = useSelector((s: RootState) => s.formBuilder.currentForm.fields.find(f => f.id === fieldId)) as FieldSchema | undefined
  const dispatch = useAppDispatch()
  const [local, setLocal] = React.useState<FieldSchema | null>(null)

  React.useEffect(()=> setLocal(field ? { ...field } : null), [field])

  if (!local) return null

 function save() {
  dispatch(updateField({ id: local!.id, patch: local! }));
  onClose();
}


  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Field</DialogTitle>
      <DialogContent>
        <Box sx={{ display:'flex', flexDirection:'column', gap:2, mt:1 }}>
          <TextField label="Label" value={local.label} onChange={e=>setLocal({...local, label: e.target.value})} />
          <TextField label="Key" value={local.key} onChange={e=>setLocal({...local, key: e.target.value})} helperText="Unique key used for values" />
          <TextField select label="Type" value={local.type} onChange={e=>setLocal({...local, type: e.target.value as FieldType})}>
            {fieldTypes.map(ft => <MenuItem key={ft.value} value={ft.value}>{ft.label}</MenuItem>)}
          </TextField>
          <FormControlLabel control={<Switch checked={local.required} onChange={e=>setLocal({...local, required: e.target.checked})} />} label="Required" />
          <TextField label="Default value" value={local.defaultValue ?? ''} onChange={e=>setLocal({...local, defaultValue: e.target.value})} />

          {(local.type === 'select' || local.type === 'radio') && (
            <TextField label="Options (comma separated)" value={(local.options||[]).join(',')} onChange={e=>setLocal({...local, options: e.target.value.split(',').map(s=>s.trim())})} />
          )}

          <ValidationEditor validations={local.validations ?? undefined} onChange={(v)=>setLocal({...local, validations: v ?? null})} />

          <DerivedFieldEditor fieldKey={local.key} allFields={allFields} derived={local.derived ?? null} onChange={(d)=>setLocal({...local, derived: d})} />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={save}>Save</Button>
      </DialogActions>
    </Dialog>
  )
}
