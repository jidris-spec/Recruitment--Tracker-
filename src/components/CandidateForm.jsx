import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Stack, TextField } from "@mui/material";
import { useState } from "react";

function CandidateForm({ open, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", position: "", email: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const canSave =
    form.name.trim() !== "" &&
    form.position.trim() !== "" &&
    /\S+@\S+\.\S+/.test(form.email);

  const handleSave = () => {
    onSubmit?.(form);
    onClose();
    setForm({ name: "", position: "", email: "" });
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Candidate</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1, minWidth: 360 }}>
          <TextField
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Position"
            name="position"
            value={form.position}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave} disabled={!canSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CandidateForm;
