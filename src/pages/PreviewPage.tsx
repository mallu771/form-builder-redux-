import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'
import FormPreview from '../components/preview/FormPreview'
import { Paper, Typography } from '@mui/material'
import { loadAllForms } from '../utils/localStorage'

export default function PreviewPage(){
  const current = useSelector((s: RootState) => s.formBuilder.currentForm)

  const formToUse = current && current.fields.length > 0 ? current : (loadAllForms()[0] ?? null)

  if (!formToUse) return <Typography>No form to preview. Create one at /create</Typography>

  return (
    <div>
      <Typography variant="h5" sx={{ mb:2 }}>{formToUse.name} — Preview</Typography>
      <Paper sx={{ p:2 }}>
        <FormPreview form={formToUse} />
      </Paper>
    </div>
  )
}
