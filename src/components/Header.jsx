import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";

function Header({ onAdd }) {
  return (
    <AppBar position="sticky" color="primary" elevation={0}>
      <Toolbar sx={{ justifyContent: "space-between", px: 2 }}>
        <Typography variant="h6">Recruitment Tracker</Typography>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" onClick={onAdd}>
            + Add Candidate
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
