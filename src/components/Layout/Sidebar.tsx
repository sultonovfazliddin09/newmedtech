import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
  Chip,
  Divider,
  Paper
} from '@mui/material';
import {
  Dashboard,
  People,
  CalendarToday,
  MedicalServices,
  AdminPanelSettings,
  LocalHospital,
  ExitToApp
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../store/auth.store';
import { api } from '../../services/api';
import PatientsList from '../../pages/patiens-list';

const drawerWidth = 280;

interface SidebarProps {
  open: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    }
    logout();
    navigate('/login');
  };

  const getMenuItems = () => {
    const baseItems = [
      { 
        text: 'Dashboard', 
        icon: <Dashboard />, 
        path: `/${user?.role}`, 
        roles: ['admin', 'doctor', 'reception'],
        color: '#1976d2'
      },
    ];

    const roleSpecificItems = [];

    if (user?.role === 'admin') {
      roleSpecificItems.push(
        { 
          text: 'Patients', 
          icon: <People />, 
          path: '/patients', 
          roles: ['admin'],
          color: '#2e7d32'
        },
         { 
          text: 'Patients List', 
          icon: <People />, 
          path: '/patientlist', 
          roles: ['admin'],
          color: '#2e7d32'
        },
        { 
          text: 'Appointments', 
          icon: <CalendarToday />, 
          path: '/appointments', 
          roles: ['admin'],
          color: '#ed6c02'
        },
        { 
          text: 'Medical Records', 
          icon: <MedicalServices />, 
          path: '/medical-records', 
          roles: ['admin'],
          color: '#9c27b0'
        },
        { 
          text: 'User Management', 
          icon: <AdminPanelSettings />, 
          path: '/users', 
          roles: ['admin'],
          color: '#d32f2f'
        },
          { 
          text: 'User List', 
          icon: <AdminPanelSettings />, 
          path: '/userslist', 
          roles: ['admin'],
          color: '#d32f2f'
        }
      );
    } else if (user?.role === 'doctor') {
      roleSpecificItems.push(
        { 
          text: 'My Patients', 
          icon: <People />, 
          path: '/patients', 
          roles: ['doctor'],
          color: '#2e7d32'
        },
        { 
          text: 'My Appointments', 
          icon: <CalendarToday />, 
          path: '/appointments', 
          roles: ['doctor'],
          color: '#ed6c02'
        },
        { 
          text: 'Medical Records', 
          icon: <MedicalServices />, 
          path: '/medical-records', 
          roles: ['doctor'],
          color: '#9c27b0'
        }
      );
    } else if (user?.role === 'reception') {
      roleSpecificItems.push(
        { 
          text: 'Patients', 
          icon: <People />, 
          path: '/patients', 
          roles: ['reception'],
          color: '#2e7d32'
        },
        { 
          text: 'Appointments', 
          icon: <CalendarToday />, 
          path: '/appointments', 
          roles: ['reception'],
          color: '#ed6c02'
        }
      );
    }

    return [...baseItems, ...roleSpecificItems];
  };

  const menuItems = getMenuItems();

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return '#d32f2f';
      case 'doctor': return '#1976d2';
      case 'reception': return '#9c27b0';
      default: return '#757575';
    }
  };

  const getRoleGradient = (role: string) => {
    switch (role) {
      case 'admin': return 'linear-gradient(135deg, #d32f2f 0%, #f44336 100%)';
      case 'doctor': return 'linear-gradient(135deg, #1976d2 0%, #2196f3 100%)';
      case 'reception': return 'linear-gradient(135deg, #9c27b0 0%, #e91e63 100%)';
      default: return 'linear-gradient(135deg, #757575 0%, #9e9e9e 100%)';
    }
  };

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
          borderRight: '1px solid #e0e0e0',
        },
      }}
    >
      <Box
        sx={{
          p: 3,
          background: getRoleGradient(user?.role || ''),
          color: 'white',
          textAlign: 'center',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <LocalHospital sx={{ fontSize: 40, mr: 1 }} />
          <Typography variant="h5" fontWeight="bold">
            PatientCare
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ opacity: 0.9 }}>
          Medical Management System
        </Typography>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          m: 2, 
          p: 2, 
          borderRadius: 2,
          background: 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 100%)',
          border: '1px solid #e0e0e0'
        }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            sx={{
              width: 50,
              height: 50,
              bgcolor: getRoleColor(user?.role || ''),
              fontSize: '1.2rem',
              fontWeight: 'bold'
            }}
          >
            {user?.firstName ? user.firstName[0] : user?.email[0].toUpperCase()}
          </Avatar>
          <Box flex={1}>
            <Typography variant="subtitle1" fontWeight="bold" noWrap>
              {user?.firstName && user?.lastName
                ? `${user.firstName} ${user.lastName}`
                : user?.email
              }
            </Typography>
            <Chip
              label={user?.role?.toUpperCase()}
              size="small"
              sx={{
                bgcolor: getRoleColor(user?.role || ''),
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.7rem'
              }}
            />
          </Box>
        </Box>
      </Paper>

      <Divider sx={{ mx: 2 }} />

      <List sx={{ px: 2, py: 1 }}>
        {menuItems.map((item, index) => (
          <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                borderRadius: 2,
                py: 1.5,
                px: 2,
                '&.Mui-selected': {
                  background: `linear-gradient(135deg, ${item.color}15 0%, ${item.color}25 100%)`,
                  borderLeft: `4px solid ${item.color}`,
                  '&:hover': {
                    background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}30 100%)`,
                  },
                },
                '&:hover': {
                  background: `${item.color}10`,
                  borderRadius: 2,
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              <ListItemIcon 
                sx={{ 
                  color: location.pathname === item.path ? item.color : 'inherit',
                  minWidth: 40
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: location.pathname === item.path ? 'bold' : 'medium',
                  color: location.pathname === item.path ? item.color : 'inherit'
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ mt: 'auto', p: 2 }}>
        <Divider sx={{ mb: 2 }} />
        
       

        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            py: 1.5,
            px: 2,
            mt: 1,
            color: '#d32f2f',
            '&:hover': {
              background: '#ffebee',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: '#d32f2f' }}>
            <ExitToApp />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Drawer>
  );
};