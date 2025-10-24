import "./App.css";
import { Section } from "./components/Section/Section.jsx";
import { useState } from "react";
import { GlobalStyle } from "./GlobalStyles";
import { Main } from "./App.js";

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const countTotalFeedback = () => {
    return good + neutral + bad;
  };

  const countPositiveFeedbackPercentage = () => {
    if (countTotalFeedback()) {
      return Math.round((good / (good + neutral + bad)) * 100);
    } else {
      return 0;
    }
  };

  const countFeedbackToState = (e) => {
    if (e.target.id === "good-btn") {
      setGood(good + 1);
    }
    if (e.target.id === "neutral-btn") {
      setNeutral(neutral + 1);
    }
    if (e.target.id === "bad-btn") {
      setBad(bad + 1);
    }
  };

  return (
    <Main>
      <GlobalStyle />
      <Section
        title={"Please leave feedbak"}
        good={good}
        neutral={neutral}
        bad={bad}
        total={countTotalFeedback()}
        positivePercentage={countPositiveFeedbackPercentage()}
        countFeedbackToState={countFeedbackToState}
      />
    </Main>
  );
};

export default App;
