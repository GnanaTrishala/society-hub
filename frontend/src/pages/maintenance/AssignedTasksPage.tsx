import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import * as maintenanceApi from "../../api/maintenance";
import PriorityChip from "../../components/maintenance/PriorityChip";
import RequestDetailDialog from "../../components/maintenance/RequestDetailDialog";
import StatusChip from "../../components/maintenance/StatusChip";
import { getErrorMessage } from "../../lib/errors";
import type { MaintenanceRequest } from "../../types/maintenance";

export default function AssignedTasksPage() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<MaintenanceRequest | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["maintenance", "assigned"],
    queryFn: maintenanceApi.getAssignedRequests,
  });

  const completeMutation = useMutation({
    mutationFn: maintenanceApi.completeRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenance", "assigned"] });
    },
    onError: (err) => setError(getErrorMessage(err)),
  });

  const progressMutation = useMutation({
    mutationFn: maintenanceApi.startProgress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenance", "assigned"] });
    },
    onError: (err) => setError(getErrorMessage(err, "Could not start work")),
  });

  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        Assigned Tasks
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Requests assigned to you for resolution
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : tasks.length === 0 ? (
        <Card>
          <CardContent>
            <Typography color="text.secondary" align="center">
              No assigned tasks at the moment.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {tasks.map((task) => (
            <Grid item xs={12} md={6} key={task.id}>
              <Card variant="outlined">
                <CardContent>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="h6">{task.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {task.building_name} · Flat {task.flat_number}
                      </Typography>
                      {task.resident && (
                        <Typography variant="caption" color="text.secondary">
                          Resident: {task.resident.full_name}
                        </Typography>
                      )}
                    </Box>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <StatusChip status={task.status} />
                      <PriorityChip priority={task.priority} />
                      <Chip label={task.issue_type.replace("_", " ")} size="small" variant="outlined" />
                    </Stack>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      <Button size="small" onClick={() => setSelected(task)}>
                        Details
                      </Button>
                      {task.status !== "in_progress" && task.status !== "completed" && (
                        <Button
                          size="small"
                          variant="outlined"
                          disabled={progressMutation.isPending}
                          onClick={() => progressMutation.mutate(task.id)}
                        >
                          Start Work
                        </Button>
                      )}
                      {task.status !== "completed" && (
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          disabled={completeMutation.isPending}
                          onClick={() => completeMutation.mutate(task.id)}
                        >
                          Mark Completed
                        </Button>
                      )}
                    </Stack>
                  </Stack>
                </CardContent>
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
