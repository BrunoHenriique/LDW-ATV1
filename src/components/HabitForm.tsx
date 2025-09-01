import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addHabit } from '../features/habits/habitsSlice';
import { Button, TextField, Select, MenuItem, Box } from '@mui/material';

const categories = ['Saúde', 'Estudo', 'Lazer', 'Outro'];

const HabitForm: React.FC = () => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    dispatch(addHabit({ name, category }));
    setName('');
    setCategory('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, mb: 2 }}>
      <TextField
        label="Nome do Hábito"
        value={name}
        onChange={e => setName(e.target.value)}
        required
      />
      <Select
        value={category}
        onChange={e => setCategory(e.target.value)}
        displayEmpty
        sx={{ minWidth: 120 }}
      >
        <MenuItem value=""><em>Categoria</em></MenuItem>
        {categories.map(cat => (
          <MenuItem key={cat} value={cat}>{cat}</MenuItem>
        ))}
      </Select>
      <Button type="submit" variant="contained">Adicionar</Button>
    </Box>
  );
};

export default HabitForm;
