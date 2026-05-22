import { Box, Paper, Typography } from "@mui/material";

export default function MaintenancePage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Maintenance
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          Maintenance requests and billing will be handled here.
        </Typography>
      </Paper>
    </Box>
  );
}
