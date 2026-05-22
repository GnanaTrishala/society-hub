import { useQuery } from "@tanstack/react-query";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ListAltIcon from "@mui/icons-material/ListAlt";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import PostAddIcon from "@mui/icons-material/PostAdd";
import { Alert, Chip, Grid } from "@mui/material";

import * as dashboardApi from "../../api/dashboard";
import AnnouncementsPanel from "../../components/dashboard/AnnouncementsPanel";
import ChartCard from "../../components/dashboard/ChartCard";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import DashboardPage from "../../components/dashboard/DashboardPage";
import DashboardSkeleton from "../../components/dashboard/DashboardSkeleton";
import QuickActions from "../../components/dashboard/QuickActions";
import RecentRequestsTable from "../../components/dashboard/RecentRequestsTable";
import StatCard from "../../components/dashboard/StatCard";
import StatGrid from "../../components/dashboard/StatGrid";
import StatusPieChart from "../../components/dashboard/StatusPieChart";
import { useAuth } from "../../context/AuthContext";

export default function ResidentDashboard() {
  const { user } = useAuth();

  const { data: overview, isLoading: overviewLoading, isError } = useQuery({
    queryKey: ["dashboard", "resident", "overview"],
    queryFn: dashboardApi.getResidentOverview,
  });

  const { data: recent = [], isLoading: recentLoading } = useQuery({
    queryKey: ["dashboard", "resident", "recent"],
    queryFn: dashboardApi.getResidentRecentRequests,
  });

  if (overviewLoading) {
    return (
      <DashboardPage>
        <DashboardSkeleton stats={3} charts={1} table />
      </DashboardPage>
    );
  }

  const firstName = user?.full_name?.split(" ")[0] ?? "there";

  return (
    <DashboardPage>
      <DashboardHeader
        gradient
        title={`Welcome back, ${firstName}`}
        subtitle="Track complaints, check society updates, and submit new maintenance requests."
        badge={
          user?.apartment_number && user?.building_name ? (
            <Chip
              label={`${user.building_name} · Apt ${user.apartment_number}`}
              color="primary"
              variant="outlined"
              size="small"
            />
          ) : undefined
        }
      />

      {isError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Could not load dashboard data. Please refresh.
        </Alert>
      )}

      <StatGrid columns={3}>
        <StatCard
          title="Total complaints"
          value={overview?.total_complaints ?? 0}
          icon={<AssignmentIcon fontSize="small" />}
        />
        <StatCard
          title="Pending"
          value={overview?.pending_complaints ?? 0}
          icon={<PendingActionsIcon fontSize="small" />}
          color="warning.main"
          subtitle="Awaiting resolution"
        />
        <StatCard
          title="Completed"
          value={overview?.completed_complaints ?? 0}
          icon={<CheckCircleIcon fontSize="small" />}
          color="success.main"
        />
      </StatGrid>

      <Grid container spacing={2.5} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4} lg={3}>
          <QuickActions
            actions={[
              {
                label: "New request",
                icon: <PostAddIcon />,
                variant: "contained",
                to: "/resident/requests/new",
              },
              {
                label: "My requests",
                icon: <ListAltIcon />,
                to: "/resident/requests",
              },
            ]}
          />
        </Grid>
        <Grid item xs={12} md={4} lg={4}>
          <ChartCard title="Status overview" subtitle="Breakdown of your requests" delay={0.12}>
            <StatusPieChart data={overview?.status_summary ?? []} />
          </ChartCard>
        </Grid>
        <Grid item xs={12} md={4} lg={5}>
          <AnnouncementsPanel announcements={overview?.announcements ?? []} />
        </Grid>
      </Grid>

      {recentLoading ? (
        <DashboardSkeleton table />
      ) : (
        <RecentRequestsTable title="Recent complaints" requests={recent} />
      )}
    </DashboardPage>
  );
}
