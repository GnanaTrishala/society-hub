import { Box, Paper, Typography } from "@mui/material";

export default function NoticesPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Notices
      </Typography>
      <Paper sx={{ p: 3 }}>
        <Typography color="text.secondary">
          Society announcements and notices will be posted here.
        </Typography>
      </Paper>
    </Box>
  );
}
