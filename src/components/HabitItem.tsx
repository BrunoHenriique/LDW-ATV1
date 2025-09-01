import React from 'react';
import { useDispatch } from 'react-redux';
import type { Habit } from '../features/habits/habitsSlice';
import { toggleCompleted, deleteHabit, editHabit } from '../features/habits/habitsSlice';
import { Card, CardContent, Typography, IconButton, Checkbox, Box, TextField, Select, MenuItem } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';

interface HabitItemProps {
  habit: Habit;
}

const categories = ['Saúde', 'Estudo', 'Lazer', 'Outro'];

const HabitItem: React.FC<HabitItemProps> = ({ habit }) => {
  const dispatch = useDispatch();
  const [editing, setEditing] = React.useState(false);
  const [name, setName] = React.useState(habit.name);
  const [category, setCategory] = React.useState(habit.category);

  const handleSave = () => {
    if (name.trim()) {
      dispatch(editHabit({ id: habit.id, name, category }));
      setEditing(false);
    }
  };

  return (
    <Card sx={{ mb: 1, background: habit.completed ? '#e0ffe0' : 'white' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Checkbox
            checked={habit.completed}
            onChange={() => dispatch(toggleCompleted(habit.id))}
            color="success"
          />
          {editing ? (
            <>
              <TextField
                value={name}
                onChange={e => setName(e.target.value)}
                size="small"
                sx={{ width: 140 }}
              />
              <Select
                value={category}
                onChange={e => setCategory(e.target.value)}
                size="small"
                sx={{ minWidth: 100 }}
              >
                <MenuItem value=""><em>Categoria</em></MenuItem>
                {categories.map(cat => (
                  <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                ))}
              </Select>
            </>
          ) : (
            <>
              <Typography
                variant="body1"
                sx={{ textDecoration: habit.completed ? 'line-through' : 'none', fontWeight: 500 }}
              >
                {habit.name}
              </Typography>
              {habit.category && (
                <Typography variant="caption" sx={{ ml: 1, color: 'gray' }}>
                  [{habit.category}]
                </Typography>
              )}
            </>
          )}
        </Box>
        <Box>
          {editing ? (
            <IconButton onClick={handleSave} color="primary">
              <SaveIcon />
            </IconButton>
          ) : (
            <IconButton onClick={() => setEditing(true)} color="info">
              <EditIcon />
            </IconButton>
          )}
          <IconButton onClick={() => dispatch(deleteHabit(habit.id))} color="error">
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default HabitItem;
