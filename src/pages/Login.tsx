import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Typography,
  TextField,
  Link,
  Box,
  Alert,
  InputAdornment,
  IconButton
} from "@mui/material";
import { Visibility, VisibilityOff, MedicalServices } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useAuth, rolePath } from "../store/auth.store";
import { api } from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setErrors({});

    if (!validate()) return;

    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      login(data.access_token, data.user);
      
      if (data.user.mustChangePassword) {
        nav("/change-password", { replace: true });
        return;
      }

      nav(rolePath[data.user.role as keyof typeof rolePath], { replace: true });
    } catch (err: any) {
      setErrors({ 
        general: err.response?.data?.message || "Invalid credentials. Please try again." 
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
        padding: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: 400 }}
      >
        <Card
          sx={{
            width: "100%",
            boxShadow: 6,
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <CardHeader
            avatar={<MedicalServices color="primary" sx={{ fontSize: 40 }} />}
            title={
              <Typography
                variant="h5"
                component="div"
                textAlign="center"
                fontWeight="bold"
                color="primary"
              >
                PatientCare Lite
              </Typography>
            }
            subheader={
              <Typography
                variant="body2"
                textAlign="center"
                color="textSecondary"
              >
                Sign in to your account
              </Typography>
            }
            sx={{ backgroundColor: "#f8f9fa", textAlign: "center" }}
          />
          <CardContent sx={{ p: 3 }}>
            {errors.general && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {errors.general}
              </Alert>
            )}
            
            <form onSubmit={onSubmit}>
              <TextField
                id="email"
                label="Email Address"
                type="email"
                value={email}
                placeholder="doctor@example.com"
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                margin="normal"
                required
                error={!!errors.email}
                helperText={errors.email}
                disabled={loading}
              />
              
              <TextField
                id="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                margin="normal"
                required
                error={!!errors.password}
                helperText={errors.password}
                disabled={loading}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              
              <Link
                href="#"
                underline="hover"
                variant="body2"
                sx={{ display: "block", textAlign: "right", mt: 1, mb: 2 }}
              >
                Forgot your password?
              </Link>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  disabled={loading}
                  sx={{ 
                    mt: 2, 
                    py: 1.5, 
                    fontSize: "1rem", 
                    fontWeight: "bold",
                    textTransform: "none"
                  }}
                >
                  {loading ? "Signing in..." : "Sign In"}
                </Button>
              </motion.div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default Login;