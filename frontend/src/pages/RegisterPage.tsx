import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  Link,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../lib/errors";
import type { UserRole } from "../types/auth";

const ROLES: { value: UserRole; label: string }[] = [
  { value: "resident", label: "Resident" },
  { value: "admin", label: "Admin" },
  { value: "maintenance", label: "Maintenance" },
  { value: "security", label: "Security" },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("resident");
  const [apartmentNumber, setApartmentNumber] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isResident = role === "resident";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!fullName || !email || !password) {
      setError("All required fields must be filled");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (isResident && (!apartmentNumber || !buildingName)) {
      setError("Apartment number and building name are required for residents");
      return;
    }

    setLoading(true);
    try {
      await register({
        full_name: fullName,
        email,
        password,
        role,
        apartment_number: isResident ? apartmentNumber : undefined,
        building_name: isResident ? buildingName : undefined,
      });
    } catch (err) {
      setError(getErrorMessage(err, "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Create account
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Register to access your role-based dashboard
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        label="Full name"
        fullWidth
        required
        margin="normal"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />
      <TextField
        label="Email"
        type="email"
        fullWidth
        required
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
      />
      <TextField
        label="Password"
        type="password"
        fullWidth
        required
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        helperText="Minimum 8 characters"
        autoComplete="new-password"
      />

      <FormControl fullWidth margin="normal">
        <InputLabel id="role-label">Role</InputLabel>
        <Select
          labelId="role-label"
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
        >
          {ROLES.map((item) => (
            <MenuItem key={item.value} value={item.value}>
              {item.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {isResident && (
        <>
          <TextField
            label="Apartment number"
            fullWidth
            required
            margin="normal"
            value={apartmentNumber}
            onChange={(e) => setApartmentNumber(e.target.value)}
          />
          <TextField
            label="Building name"
            fullWidth
            required
            margin="normal"
            value={buildingName}
            onChange={(e) => setBuildingName(e.target.value)}
          />
        </>
      )}

      <Button
        type="submit"
        variant="contained"
        fullWidth
        size="large"
        disabled={loading}
        sx={{ mt: 3 }}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : "Register"}
      </Button>

      <Typography variant="body2" align="center" sx={{ mt: 2 }}>
        Already have an account?{" "}
        <Link component={RouterLink} to="/login">
          Sign in
        </Link>
      </Typography>
    </Box>
  );
}
