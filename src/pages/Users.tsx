import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  Box,
} from "@mui/material";
import { api } from "../services/api";

type Role = "admin" | "doctor" | "reception";

export default function AddUsersPage() {
  const [email, setEmail] = useState("");
  const [firstName, setFirst] = useState("");
  const [lastName, setLast] = useState("");
  const [role, setRole] = useState<Role>("doctor");
  const [temporaryPassword, setTempPass] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setErr(null);
    setLoading(true);

    try {
      const { data } = await api.post("/users", {
        email,
        firstName,
        lastName,
        role,
        temporaryPassword,
      });
      setMsg(`Foydalanuvchi yaratildi: ${data.email}`);
      setEmail("");
      setFirst("");
      setLast("");
      setRole("doctor");
      setTempPass("");
    } catch (err) {
      return err
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      mt={25}
      px={2}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 480,
          borderRadius: 4,
          boxShadow:
            "0px 4px 20px rgba(26, 35, 126, 0.1), 0px 0px 10px rgba(26, 35, 126, 0.06)",
          bgcolor: "#fff",
        }}
        elevation={8}
      >
        <CardHeader
          title={
            <Typography
              variant="h5"
              component="div"
              fontWeight="bold"
              color="#1a237e"
              textAlign="center"
              sx={{ letterSpacing: 1 }}
            >
              Yangi foydalanuvchi yaratish
            </Typography>
          }
          sx={{ pb: 0 }}
        />

        <form onSubmit={onSubmit}>
          <CardContent sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <TextField
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              variant="outlined"
              sx={{
                borderRadius: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            />

            <TextField
              label="Ism"
              value={firstName}
              onChange={(e) => setFirst(e.target.value)}
              required
              fullWidth
              variant="outlined"
              sx={{
                borderRadius: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            />

            <TextField
              label="Familiya"
              value={lastName}
              onChange={(e) => setLast(e.target.value)}
              required
              fullWidth
              variant="outlined"
              sx={{
                borderRadius: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            />

            <TextField
              select
              label="Rolni tanlang"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              fullWidth
              required
              variant="outlined"
              sx={{
                borderRadius: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            >
              <MenuItem value="doctor">Doctor</MenuItem>
              <MenuItem value="reception">Reception</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>

            <TextField
              type="password"
              label="Vaqtinchalik parol"
              value={temporaryPassword}
              onChange={(e) => setTempPass(e.target.value)}
              required
              fullWidth
              variant="outlined"
              sx={{
                borderRadius: 3,
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                },
              }}
            />

            {msg && <Alert severity="success" variant="filled" sx={{ borderRadius: 3 }}>{msg}</Alert>}
            {err && <Alert severity="error" variant="filled" sx={{ borderRadius: 3 }}>{err}</Alert>}
          </CardContent>

          <CardActions sx={{ justifyContent: "flex-end", px: 3, pb: 3 }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
              sx={{
                borderRadius: 3,
                textTransform: "none",
                fontWeight: "bold",
                px: 4,
                py: 1.5,
                boxShadow: "0 4px 14px rgba(26, 35, 126, 0.3)",
                "&:hover": {
                  boxShadow: "0 6px 20px rgba(26, 35, 126, 0.5)",
                  bgcolor: "#121858",
                },
              }}
            >
              {loading ? "Yaratilmoqda..." : "Yaratish"}
            </Button>
          </CardActions>
        </form>
      </Card>
    </Box>
  );
}