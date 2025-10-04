
import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  CircularProgress,
  Alert,
  Grid,
  Button,
} from "@mui/material";
import { api } from "../services/api";

interface User {
  id: string;
  firstname: string;
  lastname?: string;
  email: string;
  role?: string;
}

const UsersList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  
  
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const params: Record<string, string> = {};
      if (query.trim()) {
        params.q = query.trim();
      }
      const res = await api.get("/users", { params });

      const usersData: User[] = res.data.items ?? res.data;
      setUsers(usersData);
    } catch (err) {
      setError("Foydalanuvchilarni yuklashda xatolik yuz berdi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [query]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleDelete = async (id: string) => {
    setDeleteError(null);
    try {
      await api.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((user) => user.id !== id));
    } catch (err) {
      setDeleteError("Foydalanuvchini o'chirishda xatolik yuz berdi.");
      console.error(err);
    }
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
      <TextField
        fullWidth
        label="Foydalanuvchilarni qidirish..."
        variant="outlined"
        value={query}
        onChange={handleSearch}
        margin="normal"
      />

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", my: 3 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {deleteError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {deleteError}
        </Alert>
      )}

      {!loading && users.length === 0 && !error && (
        <Typography textAlign="center" variant="body1" sx={{ mt: 3 }}>
          Foydalanuvchilar topilmadi
        </Typography>
      )}

      <Grid container spacing={2} sx={{ mt: 1 }}>
        {users.map((user) => (
          <Grid item xs={12} sm={6} md={4} key={user.id}>
            <Card variant="outlined" sx={{ bgcolor: "#f0f0f0" }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {user.firstname} {user.lastname ?? ""}
                </Typography>
                {user.email && (
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Email: {user.email}
                  </Typography>
                )}
                {user.role && (
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Role: {user.role}
                  </Typography>
                )}
                <Button
                  variant="outlined"
                  color="error"
                  onClick={() => handleDelete(user.id)}
                  size="small"
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default UsersList;
