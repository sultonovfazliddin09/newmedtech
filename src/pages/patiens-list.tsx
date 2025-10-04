import { useEffect, useState } from 'react';
import { api } from '../services/api';
import {
  Box,
  Typography,
  Paper,
  Divider,
  CircularProgress,
  Grid,
  TextField,
} from '@mui/material';

const PatientsList = () => {
  const [q, setQ] = useState('');
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (q.trim()) {
        params.q = q.trim();
      }

      const res = await api.get('/patients', { params });
      setPatients(res.data.items);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
      setPatients([]); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, [q]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQ(e.target.value);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Patient List
      </Typography>

      <TextField
        fullWidth
        placeholder="Search patients..."
        onChange={handleInput}
        value={q}
        sx={{ mb: 3 }}
      />

      {patients.length === 0 ? (
        <Typography color="text.secondary">No patients found.</Typography>
      ) : (
        <Grid container spacing={2}>
          {patients.map((patient) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={patient.id}>
              <Paper
                elevation={3}
                sx={{
                  p: 2,
                  height: '100%',
                  borderTop: '4px solid #1976d2',
                  borderRadius: 2,
                  backgroundColor: '#fdfdfd',
                  transition: 'transform 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'scale(1.02)',
                  },
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold">
                  {patient.firstName} {patient.lastName}
                </Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="body2">📞 Phone: {patient.phone}</Typography>
                <Typography variant="body2">📧 Email: {patient.email}</Typography>
                <Typography variant="body2">🚻 Gender: {patient.gender}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default PatientsList;
