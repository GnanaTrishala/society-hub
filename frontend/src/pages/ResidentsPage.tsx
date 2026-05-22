import { Box, Paper, Typography } from "@mui/material";

export default function ResidentsPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Residents
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          Resident directory and flat assignments will be managed here.
        </Typography>
      </Paper>
    </Box>
  );
}
