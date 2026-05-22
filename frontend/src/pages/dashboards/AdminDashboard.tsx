import { Link as RouterLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PeopleIcon from "@mui/icons-material/People";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { Alert, Button, Grid } from "@mui/material";

import * as dashboardApi from "../../api/dashboard";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import ChartCard from "../../components/dashboard/ChartCard";
import CompletionSummary from "../../components/dashboard/CompletionSummary";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardPage from "../../components/dashboard/DashboardPage";
import DashboardSkeleton from "../../components/dashboard/DashboardSkeleton";
import IssueBarChart from "../../components/dashboard/IssueBarChart";
import MaintenancePerformanceWidget from "../../components/dashboard/MaintenancePerformanceWidget";
import MonthlyTrendChart from "../../components/dashboard/MonthlyTrendChart";
import StatCard from "../../components/dashboard/StatCard";
import StatGrid from "../../components/dashboard/StatGrid";
import StatusPieChart from "../../components/dashboard/StatusPieChart";
import UrgentWidget from "../../components/dashboard/UrgentWidget";
import { useAuth } from "../../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useAuth();

  const { data: overview, isLoading: overviewLoading } = useQuery({
    queryKey: ["dashboard", "admin", "overview"],
    queryFn: dashboardApi.getAdminOverview,
  });

  const { data: analytics, isLoading: analyticsLoading } = useQuery({
    queryKey: ["dashboard", "admin", "analytics"],
    queryFn: dashboardApi.getAdminAnalytics,
  });

  const urgentItems =
    overview?.recent_activity.filter((r) => r.priority === "urgent") ?? [];

  if (overviewLoading || analyticsLoading) {
    return (
      <DashboardPage>
        <DashboardSkeleton stats={5} charts={3} table />
      </DashboardPage>
    );
  }

  return (
    <DashboardPage>
      <DashboardHeader
        title="Operations center"
        subtitle={`Welcome, ${user?.full_name}. Monitor society health, complaints, and team performance.`}
        actions={
          <Button component={RouterLink} to="/admin/complaints" variant="contained" size="large">
            Manage complaints
          </Button>
        }
      />

      {(overview?.urgent_requests ?? 0) > 0 && (
        <Alert
          severity="error"
          icon={<PriorityHighIcon />}
          sx={{ mb: 3, borderRadius: 2 }}
          action={
            <Button component={RouterLink} to="/admin/complaints" color="inherit" size="small">
              Review
            </Button>
          }
        >
          {overview?.urgent_requests} urgent complaint(s) need immediate attention
        </Alert>
      )}

      <StatGrid columns={5}>
        <StatCard
          title="Residents"
          value={overview?.total_residents ?? 0}
          icon={<PeopleIcon fontSize="small" />}
          subtitle="Registered"
        />
        <StatCard
          title="Total requests"
          value={overview?.total_requests ?? 0}
          icon={<AssignmentIcon fontSize="small" />}
        />
        <StatCard
          title="Pending"
          value={overview?.pending_requests ?? 0}
          icon={<WarningAmberIcon fontSize="small" />}
          color="warning.main"
        />
        <StatCard
          title="Completed"
          value={overview?.completed_requests ?? 0}
          icon={<CheckCircleIcon fontSize="small" />}
          color="success.main"
        />
        <StatCard
          title="Urgent open"
          value={overview?.urgent_requests ?? 0}
          icon={<PriorityHighIcon fontSize="small" />}
          color="error.main"
        />
      </StatGrid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <ChartCard title="By status" subtitle="All maintenance requests" delay={0.1}>
            <StatusPieChart data={analytics?.by_status ?? []} />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <ChartCard title="By issue type" delay={0.16}>
            <IssueBarChart data={analytics?.by_issue_type ?? []} />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={4}>
          <ChartCard title="Monthly trend" subtitle="Last 6 months" delay={0.22}>
            <MonthlyTrendChart data={analytics?.monthly_counts ?? []} />
          </ChartCard>
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <CompletionSummary
            completed={overview?.completed_requests ?? 0}
            total={overview?.total_requests ?? 0}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <MaintenancePerformanceWidget staff={analytics?.staff_performance ?? []} />
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={8}>
          <ActivityFeed
            items={overview?.recent_activity ?? []}
            emptyMessage="No recent activity"
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <UrgentWidget
            items={urgentItems}
            totalUrgent={overview?.urgent_requests ?? 0}
          />
        </Grid>
      </Grid>
    </DashboardPage>
  );
}
