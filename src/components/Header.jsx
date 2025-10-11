import { AppBar, Toolbar, Typography, Button, CircularProgress, Stack } from "@mui/material";

function Header({onAdd, onSubmitClick, isSubmitting}) {
    return (
        <AppBar  position="sticky" color="primary">
            <Toolbar sx={      { justifyContent: "space-between"}}>
             <Typography variant="h6"> Recruitment Tracker</Typography>
             <Stack direction="row" spacing={1}>
             <Button variant="contained" onClick={onAdd}> + Add Candidate</Button>
             <Button
             variant="contained"
             onClick={onSubmitClick}
             disabled={isSubmitting}
             >
               {isSubmitting  ? (

                <>
                    submitting
                    <CircularProgress size={16} sx={{ ml : 1 }} />
                </>
               ) : (
                "submit"
               )}
             </Button>
            </Stack>
            </Toolbar>

        </AppBar>
        
    );
}

export default Header;