import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import HabitItem from './HabitItem';
import { Box, Typography } from '@mui/material';

const HabitList: React.FC = () => {
  const habits = useSelector((state: RootState) => {
    const { habits, filterCategory } = state.habits;
    return filterCategory
      ? habits.filter(h => h.category === filterCategory)
      : habits;
  });

  if (habits.length === 0) {
    return <Typography variant="body1">Nenhum hábito cadastrado.</Typography>;
  }

  return (
    <Box sx={{ mt: 2 }}>
      {habits.map(habit => (
        <HabitItem key={habit.id} habit={habit} />
      ))}
    </Box>
  );
};

export default HabitList;
