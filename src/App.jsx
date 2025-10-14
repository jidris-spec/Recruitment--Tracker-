import React, { useState } from "react";
import { Container } from "@mui/material";
import Header from "./components/Header";
import CandidateForm from "./components/CandidateForm";

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleFormSubmit = (data) => {
    console.log("New candidate:", data);
    // We'll store and display this in the next step.
  };

  return (
    <>
      <Header onAdd={() => setIsFormOpen(true)} />
      <Container sx={{ py: 4 }}>
        <div>Loading Dashboard…</div>
      </Container>

      <CandidateForm
        open={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </>
  );
}

export default App;
