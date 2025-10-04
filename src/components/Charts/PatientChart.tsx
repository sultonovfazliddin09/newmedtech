import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Paper, Typography, Box } from '@mui/material';

interface PatientChartProps {
  data: Array<{
    month: string;
    newPatients: number;
    totalPatients: number;
  }>;
}

export const PatientChart: React.FC<PatientChartProps> = ({ data }) => {
  return (
    <Paper sx={{ p: 3, height: 400 }}>
      <Typography variant="h6" gutterBottom>
        Patient Growth Trend
      </Typography>
      <Box sx={{ width: '100%', height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="newPatients" 
              stroke="#ed6c02" 
              strokeWidth={3}
              name="New Patients"
            />
            <Line 
              type="monotone" 
              dataKey="totalPatients" 
              stroke="#1976d2" 
              strokeWidth={3}
              name="Total Patients"
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};