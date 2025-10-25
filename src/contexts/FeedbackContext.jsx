import { useState, useRef, useEffect } from "react";
import { createContext } from "react";

export const FeedbackContext = createContext(null);

export const FeedbackProvider = ({ children }) => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const feedbackType = useRef("");

  useEffect(() => {
    if (feedbackType.current) {
      console.log("Остання натиснута кнопка:", feedbackType.current);
    }
  }, [good, neutral, bad]);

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
      feedbackType.current = "good";
    }
    if (e.target.id === "neutral-btn") {
      setNeutral(neutral + 1);
      feedbackType.current = "neutral";
    }
    if (e.target.id === "bad-btn") {
      setBad(bad + 1);
      feedbackType.current = "bad";
    }
  };

  return (
    <FeedbackContext.Provider
      value={{
        good,
        neutral,
        bad,
        countTotalFeedback,
        countPositiveFeedbackPercentage,
        countFeedbackToState,
        feedbackType,
      }}
    >
      {children}
    </FeedbackContext.Provider>
  );
};
