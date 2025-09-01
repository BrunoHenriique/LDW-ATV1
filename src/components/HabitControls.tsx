import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilterCategory, clearCompleted } from '../features/habits/habitsSlice';
import type { RootState } from '../app/store';
import { Box, Select, MenuItem, Button } from '@mui/material';

const categories = ['Saúde', 'Estudo', 'Lazer', 'Outro'];

const HabitControls: React.FC = () => {
  const dispatch = useDispatch();
  const filterCategory = useSelector((state: RootState) => state.habits.filterCategory);

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
      <Select
        value={filterCategory}
        onChange={e => dispatch(setFilterCategory(e.target.value))}
        displayEmpty
        sx={{ minWidth: 120 }}
      >
        <MenuItem value=""><em>Todas as categorias</em></MenuItem>
        {categories.map(cat => (
          <MenuItem key={cat} value={cat}>{cat}</MenuItem>
        ))}
      </Select>
      <Button variant="outlined" color="secondary" onClick={() => dispatch(clearCompleted())}>
        Limpar concluídos
      </Button>
    </Box>
  );
};

export default HabitControls;
