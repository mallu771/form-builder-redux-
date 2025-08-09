import React from 'react'
import { Paper, List, ListItem, IconButton, Box, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import ArrowUpward from '@mui/icons-material/ArrowUpward'
import ArrowDownward from '@mui/icons-material/ArrowDownward'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { useAppDispatch } from '../../hooks'
import { deleteField, reorderFields } from '../../store/formBuilderSlice'
import FieldEditor from './FieldEditor'

export default function FieldList(){
  const fields = useSelector((s: RootState) => s.formBuilder.currentForm.fields)
  const dispatch = useAppDispatch()
  const [editingId, setEditingId] = React.useState<string | null>(null)

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6">Fields</Typography>
      <List>
        {fields.map((f, idx) => (
          <ListItem key={f.id} sx={{ display:'flex', alignItems:'center', gap:1 }}>
            <Box sx={{ flex:1 }}>
              <strong>{f.label}</strong> <span style={{ color:'#666' }}>({f.type})</span>
              {f.derived?.isDerived && <span style={{ marginLeft:8, color:'#0b70ff' }}>— Derived</span>}
            </Box>
            <IconButton onClick={()=>dispatch(reorderFields({ from: idx, to: Math.max(0, idx-1) }))}><ArrowUpward /></IconButton>
            <IconButton onClick={()=>dispatch(reorderFields({ from: idx, to: Math.min(fields.length-1, idx+1) }))}><ArrowDownward /></IconButton>
            <IconButton onClick={()=>setEditingId(f.id)}><EditIcon /></IconButton>
            <IconButton onClick={()=>dispatch(deleteField(f.id))}><DeleteIcon /></IconButton>

            {editingId === f.id && <FieldEditor fieldId={f.id} onClose={()=>setEditingId(null)} />}
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}
