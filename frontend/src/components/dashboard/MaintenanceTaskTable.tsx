import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import PriorityChip from "../maintenance/PriorityChip";
import StatusChip from "../maintenance/StatusChip";
import type { MaintenanceRequest } from "../../types/maintenance";
import EmptyState from "./EmptyState";

interface MaintenanceTaskTableProps {
  tasks: MaintenanceRequest[];
  onStart?: (id: number) => void;
  onComplete?: (id: number) => void;
  actionsDisabled?: boolean;
  viewAllPath?: string;
}

export default function MaintenanceTaskTable({
  tasks,
  onStart,
  onComplete,
  actionsDisabled,
  viewAllPath = "/maintenance/tasks",
}: MaintenanceTaskTableProps) {
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No assigned tasks"
        description="Tasks assigned by admin will appear here."
        action={
          <Button component={RouterLink} to={viewAllPath} variant="outlined">
            View all tasks
          </Button>
        }
      />
    );
  }

  return (
    <>
      <TableContainer sx={{ display: { xs: "none", sm: "block" } }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: "action.hover" }}>
              <TableCell sx={{ fontWeight: 600 }}>Task</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Priority</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {task.title}
                  </Typography>
                  {task.resident && (
                    <Typography variant="caption" color="text.secondary">
                      {task.resident.full_name}
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {task.building_name} · {task.flat_number}
                  </Typography>
                </TableCell>
                <TableCell>
                  <StatusChip status={task.status} />
                </TableCell>
                <TableCell>
                  <PriorityChip priority={task.priority} />
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    {task.status !== "in_progress" && task.status !== "completed" && onStart && (
                      <Button
                        size="small"
                        variant="outlined"
                        disabled={actionsDisabled}
                        onClick={() => onStart(task.id)}
                      >
                        Start
                      </Button>
                    )}
                    {task.status !== "completed" && onComplete && (
                      <Button
                        size="small"
                        variant="contained"
                        color="success"
                        disabled={actionsDisabled}
                        onClick={() => onComplete(task.id)}
                      >
                        Complete
                      </Button>
                    )}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: { xs: "block", sm: "none" } }}>
        {tasks.map((task) => (
          <Paper key={task.id} variant="outlined" sx={{ p: 2, mb: 1.5, borderColor: "divider" }}>
            <Typography variant="subtitle2" fontWeight={600}>
              {task.title}
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block">
              {task.building_name} · {task.flat_number}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap>
              <StatusChip status={task.status} />
              <PriorityChip priority={task.priority} />
            </Stack>
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
              {task.status !== "in_progress" && task.status !== "completed" && onStart && (
                <Button size="small" variant="outlined" disabled={actionsDisabled} onClick={() => onStart(task.id)}>
                  Start
                </Button>
              )}
              {task.status !== "completed" && onComplete && (
                <Button size="small" variant="contained" color="success" disabled={actionsDisabled} onClick={() => onComplete(task.id)}>
                  Complete
                </Button>
              )}
            </Stack>
          </Paper>
        ))}
      </Box>
    </>
  );
}
