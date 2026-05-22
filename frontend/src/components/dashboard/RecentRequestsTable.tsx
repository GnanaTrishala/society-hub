import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { alpha } from "@mui/material/styles";

import MotionSurface from "../motion/MotionSurface";
import PriorityChip from "../maintenance/PriorityChip";
import StatusChip from "../maintenance/StatusChip";
import type { MaintenanceRequest } from "../../types/maintenance";
import { surfaceCardSx } from "../../lib/dashboardStyles";
import EmptyState from "./EmptyState";

interface RecentRequestsTableProps {
  title?: string;
  requests: MaintenanceRequest[];
  onRowClick?: (request: MaintenanceRequest) => void;
  emptyTitle?: string;
  delay?: number;
}

export default function RecentRequestsTable({
  title = "Recent Requests",
  requests,
  onRowClick,
  emptyTitle = "No requests yet",
  delay = 0.2,
}: RecentRequestsTableProps) {
  if (requests.length === 0) {
    return (
      <MotionSurface delay={delay} hover={false}>
        <Paper elevation={0} sx={[surfaceCardSx, { p: 2.5 }]}>
          {title && (
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {title}
            </Typography>
          )}
          <EmptyState title={emptyTitle} description="New activity will appear here." />
        </Paper>
      </MotionSurface>
    );
  }

  return (
    <MotionSurface delay={delay} hover={false}>
      <Paper elevation={0} sx={[surfaceCardSx, { overflow: "hidden" }]}>
        {title && (
          <Typography variant="subtitle1" fontWeight={700} sx={{ px: 2.5, pt: 2.5, pb: 1 }}>
            {title}
          </Typography>
        )}
        <TableContainer sx={{ display: { xs: "none", md: "block" } }}>
          <Table size="small">
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: (theme) => alpha(theme.palette.text.primary, 0.03),
                }}
              >
                <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Location</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Priority</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {requests.map((row) => (
                <TableRow
                  key={row.id}
                  hover
                  sx={{
                    cursor: onRowClick ? "pointer" : "default",
                    transition: "background-color 0.15s ease",
                  }}
                  onClick={() => onRowClick?.(row)}
                >
                  <TableCell>
                    <Typography variant="body2" fontWeight={500} noWrap sx={{ maxWidth: 200 }}>
                      {row.title}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {row.building_name} · {row.flat_number}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <PriorityChip priority={row.priority} />
                  </TableCell>
                  <TableCell>
                    <StatusChip status={row.status} />
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(row.created_at).toLocaleDateString()}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: { xs: "block", md: "none" }, px: 2, pb: 2 }}>
          {requests.map((row) => (
            <Paper
              key={row.id}
              variant="outlined"
              sx={{
                p: 2,
                mb: 1.5,
                borderColor: (theme) => alpha(theme.palette.text.primary, 0.08),
                borderRadius: 2,
              }}
              onClick={() => onRowClick?.(row)}
            >
              <Typography variant="subtitle2" fontWeight={600}>
                {row.title}
              </Typography>
              <Typography variant="caption" color="text.secondary" display="block">
                {row.building_name} · {row.flat_number}
              </Typography>
              <Box sx={{ display: "flex", gap: 1, mt: 1, flexWrap: "wrap" }}>
                <PriorityChip priority={row.priority} />
                <StatusChip status={row.status} />
              </Box>
            </Paper>
          ))}
        </Box>
      </Paper>
    </MotionSurface>
  );
}
