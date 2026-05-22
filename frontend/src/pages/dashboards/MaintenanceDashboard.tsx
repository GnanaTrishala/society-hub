import { Link as RouterLink } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import { Alert, Box, Button, Grid, Paper, Typography } from "@mui/material";

import * as dashboardApi from "../../api/dashboard";
import * as maintenanceApi from "../../api/maintenance";
import CompletionSummary from "../../components/dashboard/CompletionSummary";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardPage from "../../components/dashboard/DashboardPage";
import DashboardSkeleton from "../../components/dashboard/DashboardSkeleton";
import MaintenanceTaskTable from "../../components/dashboard/MaintenanceTaskTable";
import StatCard from "../../components/dashboard/StatCard";
import StatGrid from "../../components/dashboard/StatGrid";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../lib/errors";

export default function MaintenanceDashboard() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: overview, isLoading } = useQuery({
    queryKey: ["dashboard", "maintenance", "overview"],
    queryFn: dashboardApi.getMaintenanceOverview,
  });

  const progressMutation = useMutation({
    mutationFn: maintenanceApi.startProgress,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard", "maintenance"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance", "assigned"] });
    },
  });

  const completeMutation = useMutation({
    mutationFn: maintenanceApi.completeRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard", "maintenance"] });
      queryClient.invalidateQueries({ queryKey: ["maintenance", "assigned"] });
    },
  });

  if (isLoading) {
    return (
      <DashboardPage>
        <DashboardSkeleton stats={3} table />
      </DashboardPage>
    );
  }

  const tasks = overview?.recent_updates ?? [];
  const actionsBusy = progressMutation.isPending || completeMutation.isPending;

  return (
    <DashboardPage>
      <DashboardHeader
        title="Work overview"
        subtitle={`${user?.full_name}, manage assigned tasks and keep requests moving.`}
        actions={
          <Button
            component={RouterLink}
            to="/maintenance/tasks"
            variant="contained"
            size="large"
          >
            All assigned tasks
          </Button>
        }
      />

      <StatGrid columns={3}>
        <StatCard
          title="Assigned"
          value={overview?.assigned_tasks ?? 0}
          icon={<AssignmentIcon fontSize="small" />}
        />
        <StatCard
          title="In progress"
          value={overview?.pending_assignments ?? 0}
          icon={<PendingActionsIcon fontSize="small" />}
          color="warning.main"
          subtitle="Active workload"
        />
        <StatCard
          title="Completed"
          value={overview?.completed_tasks ?? 0}
          icon={<CheckCircleIcon fontSize="small" />}
          color="success.main"
        />
      </StatGrid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <CompletionSummary
            completed={overview?.completed_tasks ?? 0}
            total={overview?.assigned_tasks ?? 0}
            label="Your completion rate"
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              height: "100%",
              border: 1,
              borderColor: "divider",
              display: "flex",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                Workflow
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Start work when you begin a task, then mark it complete once resolved.
                Residents are notified when status changes.
              </Typography>
              <Button component={RouterLink} to="/maintenance/tasks" variant="outlined">
                Open task board
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          border: 1,
          borderColor: "divider",
          borderRadius: 3,
          boxShadow: "0 4px 24px rgba(15, 23, 42, 0.04)",
        }}
      >
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          Recent updates
        </Typography>

        {(progressMutation.isError || completeMutation.isError) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {getErrorMessage(progressMutation.error ?? completeMutation.error)}
          </Alert>
        )}

        <MaintenanceTaskTable
          tasks={tasks}
          onStart={(id) => progressMutation.mutate(id)}
          onComplete={(id) => completeMutation.mutate(id)}
          actionsDisabled={actionsBusy}
        />
      </Paper>
    </DashboardPage>
  );
}
