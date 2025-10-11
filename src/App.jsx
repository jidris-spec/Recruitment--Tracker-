import React, {useState} from "react";
import { Container} from "@mui/material";
import Header from "./components/Header";

function App(){

    const [open, setOpen] = useState(false);

    return (
        <>
        <Header onAdd={() => setOpen(true)} />
        <Container sx={{ py:4}} >
            <div>loading dashboard ....</div>
        </Container>
        </>

    );

}

export default App;