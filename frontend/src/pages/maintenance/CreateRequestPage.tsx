import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import * as maintenanceApi from "../../api/maintenance";
import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../lib/errors";
import { ISSUE_TYPES, PRIORITIES } from "../../lib/maintenance";
import type { IssueType, Priority } from "../../types/maintenance";

export default function CreateRequestPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [issueType, setIssueType] = useState<IssueType>("plumbing");
  const [priority, setPriority] = useState<Priority>("medium");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const mutation = useMutation({
    mutationFn: maintenanceApi.createRequest,
    onSuccess: () => {
      setSuccess(true);
      setTimeout(() => navigate("/resident/requests"), 1500);
    },
    onError: (err) => setError(getErrorMessage(err, "Failed to create request")),
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(false);

    if (title.length < 3 || description.length < 10) {
      setError("Title (min 3 chars) and description (min 10 chars) are required");
      return;
    }

    mutation.mutate({
      title,
      description,
      issue_type: issueType,
      priority,
      flat_number: user?.apartment_number ?? undefined,
      building_name: user?.building_name ?? undefined,
    });
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        New Maintenance Request
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Describe the issue and we&apos;ll assign it to the right team
      </Typography>

      <Paper sx={{ p: { xs: 2, sm: 3 }, maxWidth: 640 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Request submitted successfully!
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Title"
            fullWidth
            required
            margin="normal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <TextField
            label="Description"
            fullWidth
            required
            multiline
            rows={4}
            margin="normal"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            helperText="Minimum 10 characters"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Issue type</InputLabel>
            <Select
              label="Issue type"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value as IssueType)}
            >
              {ISSUE_TYPES.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel>Priority</InputLabel>
            <Select
              label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              {PRIORITIES.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {user?.apartment_number && user?.building_name && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Location: {user.building_name} · Flat {user.apartment_number}
            </Typography>
          )}

          <Box sx={{ mt: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button
              type="submit"
              variant="contained"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? <CircularProgress size={24} /> : "Submit Request"}
            </Button>
            <Button component={RouterLink} to="/resident/requests" variant="outlined">
              Cancel
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
