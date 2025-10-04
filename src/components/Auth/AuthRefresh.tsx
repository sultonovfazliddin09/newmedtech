import { useEffect } from "react";
import { api } from "../../services/api";
import { useAuth } from "../../store/auth.store";
import { Box, CircularProgress, Typography } from "@mui/material";

export function AuthRefresh({ children }: { children: React.ReactNode }) {
  const { token, login, logout, booted, setBooted } = useAuth();

  useEffect(() => {
    (async () => {
      if (booted) return;
      try {
        if (!token) {
          const { data } = await api.post("/auth/refresh");
          if (data?.access_token) login(data.access_token, data.user);
        }
      } catch {
        logout();
      } finally {
        setBooted(true);
      }
    })();
  }, [booted, token, login, logout, setBooted]);

  if (!booted) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          gap: 2
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="textSecondary">
          Loading PatientCare...
        </Typography>
      </Box>
    );
  }

  return <>{children}</>;
}