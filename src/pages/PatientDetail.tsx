import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Person,
  Phone,
  Email,
  Add,
  MedicalServices,
  ArrowBack
} from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';
import { useParams, useNavigate } from 'react-router-dom';
import { patientsService } from '../services/patients.service';
import { medicalRecordsService } from '../services/medicalRecords.service';
import { Patient } from '../store/patients.store';
import {  useMedicalRecords } from '../store/medicalRecords.store';
import { useAuth } from '../store/auth.store';

const PatientDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { records, setRecords, addRecord } = useMedicalRecords();
  
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    type: '',
    description: '',
    prescription: ''
  });

  useEffect(() => {
    if (id) {
      fetchPatientData();
    }
  }, [id]);

  const fetchPatientData = async () => {
    try {
      setLoading(true);
      const [patientData, recordsData] = await Promise.all([
        patientsService.getById(id!),
        medicalRecordsService.getByPatientId(id!)
      ]);
      setPatient(patientData);
      setRecords(recordsData);
    } catch (error) {
      console.error('Error fetching patient data:', error);
      setError('Failed to load patient data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddRecord = async () => {
    try {
      if (!formData.type || !formData.description) {
        setError('Please fill in all required fields');
        return;
      }

      const newRecord = await medicalRecordsService.create(id!, formData);
      addRecord(newRecord);
      setOpenDialog(false);
      setFormData({ type: '', description: '', prescription: '' });
      setError('');
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to add medical record');
    }
  };

  const canAddRecords = user?.role === 'admin' || user?.role === 'doctor';

  if (loading) {
    return (
      <Layout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={60} />
        </Box>
      </Layout>
    );
  }

  if (!patient) {
    return (
      <Layout>
        <Alert severity="error">Patient not found</Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/patients')}
          sx={{ mb: 2 }}
        >
          Back to Patients
        </Button>
        <Typography variant="h4" component="h1" gutterBottom>
          Patient Details
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Patient Information */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
                  <Person sx={{ fontSize: 30 }} />
                </Avatar>
                <Box>
                  <Typography variant="h6">
                    {patient.firstName} {patient.lastName}
                  </Typography>
                  <Chip
                    label={patient.gender}
                    size="small"
                    color={patient.gender === 'male' ? 'primary' : 'secondary'}
                    variant="outlined"
                  />
                </Box>
              </Box>
              
              <Box display="flex" alignItems="center" gap={1} mb={1}>
                <Phone fontSize="small" color="action" />
                <Typography variant="body2">{patient.phone}</Typography>
              </Box>
              
              {patient.email && (
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Email fontSize="small" color="action" />
                  <Typography variant="body2">{patient.email}</Typography>
                </Box>
              )}
              
              {patient.notes && (
                <Box mt={2}>
                  <Typography variant="subtitle2" gutterBottom>
                    Notes:
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {patient.notes}
                  </Typography>
                </Box>
              )}
              
              <Box mt={2}>
                <Typography variant="caption" color="textSecondary">
                  Created: {new Date(patient.createdAt).toLocaleDateString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Medical Records */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Medical Records</Typography>
              {canAddRecords && (
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => setOpenDialog(true)}
                >
                  Add Record
                </Button>
              )}
            </Box>
            
            <List>
              {records.length > 0 ? records.map((record) => (
                <ListItem key={record.id} divider>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'secondary.main' }}>
                      <MedicalServices />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={record.type}
                    secondary={
                      <Box>
                        <Typography variant="body2" color="textSecondary">
                          {record.description}
                        </Typography>
                        {record.prescription && (
                          <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
                            Prescription: {record.prescription}
                          </Typography>
                        )}
                        <Typography variant="caption" color="textSecondary">
                          {new Date(record.createdAt).toLocaleDateString()} - 
                          {record.author ? ` Dr. ${record.author.firstName} ${record.author.lastName}` : ' Unknown'}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              )) : (
                <ListItem>
                  <ListItemText primary="No medical records found" />
                </ListItem>
              )}
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Add Medical Record Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Medical Record</DialogTitle>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          
          <FormControl fullWidth margin="normal">
            <InputLabel>Type</InputLabel>
            <Select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              label="Type"
            >
              <MenuItem value="Consultation">Consultation</MenuItem>
              <MenuItem value="Diagnosis">Diagnosis</MenuItem>
              <MenuItem value="Treatment">Treatment</MenuItem>
              <MenuItem value="Follow-up">Follow-up</MenuItem>
              <MenuItem value="Lab Results">Lab Results</MenuItem>
            </Select>
          </FormControl>
          
          <TextField
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            fullWidth
            margin="normal"
            multiline
            rows={4}
            required
          />
          
          <TextField
            label="Prescription (Optional)"
            value={formData.prescription}
            onChange={(e) => setFormData({ ...formData, prescription: e.target.value })}
            fullWidth
            margin="normal"
            multiline
            rows={2}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleAddRecord} variant="contained">
            Add Record
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};

export default PatientDetail;