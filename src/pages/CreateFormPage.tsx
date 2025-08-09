import React from 'react'
import { Paper, Typography, Box, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'
import { useAppDispatch } from '../hooks'
import { addField, resetCurrentForm, setFormName } from '../store/formBuilderSlice'
import FieldList from '../components/builder/FieldList'
import { saveFormSchema } from '../utils/localStorage'
import { v4 as uuidv4 } from 'uuid'
import FormPreview from '../components/preview/FormPreview'

export default function CreateFormPage() {
  const currentForm = useSelector((s: RootState) => s.formBuilder.currentForm)
  const dispatch = useAppDispatch()
  const [saveOpen, setSaveOpen] = React.useState(false)
  const [name, setName] = React.useState(currentForm.name || '')

  React.useEffect(() => setName(currentForm.name || ''), [currentForm.name])

  function handleSave() {
    if (!name || name.trim() === '') {
      alert('Please enter a form name')
      return
    }
    const id = currentForm.id || uuidv4()
    const formToSave = { ...currentForm, id, name: name.trim(), createdAt: new Date().toISOString() }
    saveFormSchema(formToSave)
    alert('Form saved to localStorage')
    setSaveOpen(false)
  }

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap',
        alignItems: 'flex-start',
      }}
    >
      <Box sx={{ flex: '1 1 300px', minWidth: 300 }}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">Add Field</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
            <Button variant="outlined" onClick={() => dispatch(addField('text'))}>
              Text
            </Button>
            <Button variant="outlined" onClick={() => dispatch(addField('number'))}>
              Number
            </Button>
            <Button variant="outlined" onClick={() => dispatch(addField('textarea'))}>
              Textarea
            </Button>
            <Button variant="outlined" onClick={() => dispatch(addField('select'))}>
              Select
            </Button>
            <Button variant="outlined" onClick={() => dispatch(addField('radio'))}>
              Radio
            </Button>
            <Button variant="outlined" onClick={() => dispatch(addField('checkbox'))}>
              Checkbox
            </Button>
            <Button variant="outlined" onClick={() => dispatch(addField('date'))}>
              Date
            </Button>
          </Box>

         
        </Paper>

        <Dialog open={saveOpen} onClose={() => setSaveOpen(false)}>
          <DialogTitle>Save Form</DialogTitle>
          <DialogContent>
            <TextField fullWidth label="Form name" value={name} onChange={e => setName(e.target.value)} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSaveOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} variant="contained">
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Box>

      <Box sx={{ flex: '2 1 600px', minWidth: 300 }}>
         <Box sx={{ mt: 3 }}>
            <Button variant="contained" color="secondary" onClick={() => dispatch(resetCurrentForm())}>
              Reset Form
            </Button>
          </Box>

          <Box sx={{ mt: 3 }}>
            <TextField
              label="Form name"
              value={name}
              onChange={e => {
                setName(e.target.value)
                dispatch(setFormName(e.target.value))
              }}
              fullWidth
            />
            <Button sx={{ mt: 1 }} variant="contained" fullWidth onClick={() => setSaveOpen(true)}>
              Save Form
            </Button>
          </Box>
        <FieldList />
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1">Preview (live)</Typography>
          <Paper sx={{ p: 2, mt: 1 }}>
            <FormPreview form={currentForm} />
          </Paper>
        </Box>
      </Box>
    </Box>
  )
}
