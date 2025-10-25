import "./App.css";
import { Section } from "./components/Section/Section.jsx";
import { useState } from "react";
import { GlobalStyle } from "./GlobalStyles";
import { Main } from "./App.js";
import { FeedbackProvider } from "./contexts/FeedbackContext.jsx";

const App = () => {
  return (
    <Main>
      <GlobalStyle />
      <FeedbackProvider>
        <Section title={"Please leave feedbak"} />
      </FeedbackProvider>
    </Main>
  );
};

export default App;
