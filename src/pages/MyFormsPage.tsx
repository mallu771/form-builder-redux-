import React from 'react'
import { loadAllForms, deleteFormSchema } from '../utils/localStorage'
import {List,ListItem,ListItemButton,
  ListItemText,
  IconButton,
  Paper,
  Typography,
  Box,
  Button
} from "@mui/material";

import DeleteIcon from '@mui/icons-material/Delete'
import { useAppDispatch } from '../hooks'
import { loadFormToEditor } from '../store/formBuilderSlice'
import { useNavigate } from 'react-router-dom'

export default function MyFormsPage(){
  const [forms, setForms] = React.useState(() => loadAllForms())
  const dispatch = useAppDispatch()
  const nav = useNavigate()

  function openForm(id: string){
    const f = forms.find(x=>x.id===id)!
    if (f) {
      dispatch(loadFormToEditor(f))
      nav('/preview')
    }
  }

  function remove(id: string){
    deleteFormSchema(id)
    setForms(loadAllForms())
  }

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6">My Forms</Typography>
      <List>
        {forms.map(f => (
         <ListItem
  key={f.id}
  secondaryAction={
    <IconButton edge="end" onClick={() => remove(f.id)}>
      <DeleteIcon />
    </IconButton>
  }
>
  <ListItemButton onClick={() => openForm(f.id)}>
    <ListItemText
      primary={f.name}
      secondary={new Date(f.createdAt).toLocaleString()}
    />
  </ListItemButton>
</ListItem>

        ))}
      </List>
      <Box sx={{ mt:2 }}>
        <Button variant="outlined" onClick={() => setForms(loadAllForms())}>Refresh</Button>
      </Box>
    </Paper>
  )
}
