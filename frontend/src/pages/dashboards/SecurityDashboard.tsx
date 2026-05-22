import { Box, Paper, Typography } from "@mui/material";

import { useAuth } from "../../context/AuthContext";

export default function SecurityDashboard() {
  const { user } = useAuth();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Security Dashboard
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography gutterBottom>Welcome, {user?.full_name}</Typography>
        <Typography color="text.secondary">
          Visitor logs and security alerts will be shown here.
        </Typography>
      </Paper>
    </Box>
  );
}
