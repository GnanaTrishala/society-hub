import {
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import type { MaintenanceRequest } from "../../types/maintenance";
import PriorityChip from "./PriorityChip";
import StatusChip from "./StatusChip";

interface RequestDetailDialogProps {
  open: boolean;
  request: MaintenanceRequest | null;
  onClose: () => void;
}

export default function RequestDetailDialog({
  open,
  request,
  onClose,
}: RequestDetailDialogProps) {
  if (!request) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{request.title}</DialogTitle>
      <DialogContent>
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <StatusChip status={request.status} />
          <PriorityChip priority={request.priority} />
        </Stack>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          {request.building_name} · Flat {request.flat_number}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Issue: {request.issue_type.replace("_", " ")}
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" gutterBottom>
          Description
        </Typography>
        <Typography variant="body1" paragraph>
          {request.description}
        </Typography>

        {request.assigned_staff && (
          <>
            <Typography variant="subtitle2" gutterBottom>
              Assigned to
            </Typography>
            <Typography variant="body2">
              {request.assigned_staff.full_name}
            </Typography>
          </>
        )}

        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 2 }}>
          Created: {new Date(request.created_at).toLocaleString()}
        </Typography>
        <Typography variant="caption" color="text.secondary" display="block">
          Updated: {new Date(request.updated_at).toLocaleString()}
        </Typography>
      </DialogContent>
    </Dialog>
  );
}
