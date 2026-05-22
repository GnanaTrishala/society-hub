import { Box, Paper, Typography } from "@mui/material";

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          Welcome to SocietyHub Lite. Society overview and stats will appear here.
        </Typography>
      </Paper>
    </Box>
  );
}
