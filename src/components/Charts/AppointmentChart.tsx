import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

interface AppointmentChartProps {
  data: Array<{
    day: string;
    appointments: number;
    completed: number;
  }>;
}

export const AppointmentChart: React.FC<AppointmentChartProps> = ({ data }) => {
  return (
    <Paper sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        Weekly Appointments Overview
      </Typography>
      <Box sx={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="appointments" fill="#1976d2" name="Total Appointments" />
            <Bar dataKey="completed" fill="#2e7d32" name="Completed" />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};