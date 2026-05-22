import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import * as maintenanceApi from "../../api/maintenance";
import PriorityChip from "../../components/maintenance/PriorityChip";
import StatusChip from "../../components/maintenance/StatusChip";
import { getErrorMessage } from "../../lib/errors";
import { ISSUE_TYPES, PRIORITIES, STATUSES } from "../../lib/maintenance";
import type {
  IssueType,
  MaintenanceRequest,
  Priority,
  RequestStatus,
} from "../../types/maintenance";

export default function AdminComplaintsPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "">("");
  const [issueFilter, setIssueFilter] = useState<IssueType | "">("");
  const [assignTarget, setAssignTarget] = useState<MaintenanceRequest | null>(null);
  const [staffId, setStaffId] = useState<number | "">("");
  const [statusTarget, setStatusTarget] = useState<MaintenanceRequest | null>(null);
  const [newStatus, setNewStatus] = useState<RequestStatus>("pending");
  const [error, setError] = useState<string | null>(null);

  const params = useMemo(
    () => ({
      page: page + 1,
      page_size: pageSize,
      search: search || undefined,
      status: statusFilter || undefined,
      priority: priorityFilter || undefined,
      issue_type: issueFilter || undefined,
    }),
    [page, pageSize, search, statusFilter, priorityFilter, issueFilter],
  );

  const { data, isLoading } = useQuery({
    queryKey: ["maintenance", "admin", params],
    queryFn: () => maintenanceApi.listAllRequests(params),
  });

  const { data: staff = [] } = useQuery({
    queryKey: ["maintenance", "staff"],
    queryFn: maintenanceApi.getMaintenanceStaff,
  });

  const assignMutation = useMutation({
    mutationFn: ({ id, staffId: sid }: { id: number; staffId: number }) =>
      maintenanceApi.assignRequest(id, sid),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenance"] });
      setAssignTarget(null);
      setStaffId("");
    },
    onError: (err) => setError(getErrorMessage(err)),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: RequestStatus }) =>
      maintenanceApi.updateRequestStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["maintenance"] });
      setStatusTarget(null);
    },
    onError: (err) => setError(getErrorMessage(err)),
  });

  const handleSearch = () => {
    setPage(0);
    setSearch(searchInput.trim());
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        All Complaints
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Manage, assign, and update maintenance requests
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
          <TextField
            size="small"
            placeholder="Search title, description, flat..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1, minWidth: 200 }}
          />
          <Button variant="contained" onClick={handleSearch}>
            Search
          </Button>
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel>Status</InputLabel>
            <Select
              label="Status"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value as RequestStatus | ""); setPage(0); }}
            >
              <MenuItem value="">All</MenuItem>
              {STATUSES.map((s) => (
                <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Priority</InputLabel>
            <Select
              label="Priority"
              value={priorityFilter}
              onChange={(e) => { setPriorityFilter(e.target.value as Priority | ""); setPage(0); }}
            >
              <MenuItem value="">All</MenuItem>
              {PRIORITIES.map((p) => (
                <MenuItem key={p.value} value={p.value}>{p.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <InputLabel>Issue</InputLabel>
            <Select
              label="Issue"
              value={issueFilter}
              onChange={(e) => { setIssueFilter(e.target.value as IssueType | ""); setPage(0); }}
            >
              <MenuItem value="">All</MenuItem>
              {ISSUE_TYPES.map((i) => (
                <MenuItem key={i.value} value={i.value}>{i.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      <TableContainer component={Paper}>
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Issue</TableCell>
                  <TableCell>Priority</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Assigned</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.items.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.building_name} · {row.flat_number}</TableCell>
                    <TableCell>{row.issue_type.replace("_", " ")}</TableCell>
                    <TableCell><PriorityChip priority={row.priority} /></TableCell>
                    <TableCell><StatusChip status={row.status} /></TableCell>
                    <TableCell>{row.assigned_staff?.full_name ?? "—"}</TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => {
                            setAssignTarget(row);
                            setStaffId(row.assigned_staff_id ?? "");
                          }}
                        >
                          Assign
                        </Button>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => {
                            setStatusTarget(row);
                            setNewStatus(row.status);
                          }}
                        >
                          Status
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TablePagination
              component="div"
              count={data?.total ?? 0}
              page={page}
              onPageChange={(_, p) => setPage(p)}
              rowsPerPage={pageSize}
              onRowsPerPageChange={(e) => {
                setPageSize(parseInt(e.target.value, 10));
                setPage(0);
              }}
              rowsPerPageOptions={[5, 10, 25]}
            />
          </>
        )}
      </TableContainer>

      <Dialog open={Boolean(assignTarget)} onClose={() => setAssignTarget(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Assign Staff</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Maintenance staff</InputLabel>
            <Select
              label="Maintenance staff"
              value={staffId}
              onChange={(e) => setStaffId(e.target.value as number)}
            >
              {staff.map((s) => (
                <MenuItem key={s.id} value={s.id}>{s.full_name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAssignTarget(null)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={!staffId || assignMutation.isPending}
            onClick={() => assignTarget && staffId && assignMutation.mutate({ id: assignTarget.id, staffId })}
          >
            Assign
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={Boolean(statusTarget)} onClose={() => setStatusTarget(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Update Status</DialogTitle>
        <DialogContent>
          <FormControl fullWidth margin="normal">
            <InputLabel>Status</InputLabel>
            <Select
              label="Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as RequestStatus)}
            >
              {STATUSES.map((s) => (
                <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setStatusTarget(null)}>Cancel</Button>
          <Button
            variant="contained"
            disabled={statusMutation.isPending}
            onClick={() => statusTarget && statusMutation.mutate({ id: statusTarget.id, status: newStatus })}
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
