import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import AddIcon from "@mui/icons-material/Add";
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import * as maintenanceApi from "../../api/maintenance";
import PriorityChip from "../../components/maintenance/PriorityChip";
import RequestDetailDialog from "../../components/maintenance/RequestDetailDialog";
import StatusChip from "../../components/maintenance/StatusChip";
import type { MaintenanceRequest } from "../../types/maintenance";

export default function MyRequestsPage() {
  const [selected, setSelected] = useState<MaintenanceRequest | null>(null);

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["maintenance", "my-requests"],
    queryFn: maintenanceApi.getMyRequests,
  });

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h4" fontWeight={600}>
            My Requests
          </Typography>
          <Typography color="text.secondary">
            Track your maintenance complaints
          </Typography>
        </Box>
        <Button
          component={RouterLink}
          to="/resident/requests/new"
          variant="contained"
          startIcon={<AddIcon />}
        >
          New Request
        </Button>
      </Box>

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : requests.length === 0 ? (
        <Card>
          <CardContent>
            <Typography color="text.secondary" align="center">
              No requests yet. Create your first maintenance request.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {requests.map((request) => (
            <Grid item xs={12} sm={6} md={4} key={request.id}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardActionArea onClick={() => setSelected(request)} sx={{ height: "100%" }}>
                  <CardContent>
                    <Typography variant="h6" noWrap gutterBottom>
                      {request.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap sx={{ mb: 2 }}>
                      {request.building_name} · {request.flat_number}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <StatusChip status={request.status} />
                      <PriorityChip priority={request.priority} />
                    </Stack>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2 }}>
                      {new Date(request.created_at).toLocaleDateString()}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <RequestDetailDialog
        open={Boolean(selected)}
        request={selected}
        onClose={() => setSelected(null)}
      />
    </Box>
  );
}
