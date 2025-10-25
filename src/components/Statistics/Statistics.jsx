import { List, Title, Text, Span } from "./Statistics.js";

import { FeedbackContext } from "../../contexts/FeedbackContext.jsx";
import React, { useContext } from "react";

export const Statistics = () => {
  const {
    good,
    neutral,
    bad,
    countTotalFeedback,
    countPositiveFeedbackPercentage,
    feedbackType,
  } = useContext(FeedbackContext);

  const total = countTotalFeedback();
  const positivePercentage = countPositiveFeedbackPercentage();
  return (
    <section>
      <Title>Statistics</Title>
      <List>
        <li>
          <Text>
            Good: <Span>{good}</Span>
          </Text>
        </li>
        <li>
          <Text>
            Neutral: <Span>{neutral}</Span>
          </Text>
        </li>
        <li>
          <Text>
            Bad: <Span>{bad}</Span>
          </Text>
        </li>
        <li>
          <Text>
            Total: <Span>{total}</Span>
          </Text>
        </li>
        <li>
          <Text>
            Positive feedback: <Span>{positivePercentage}%</Span>
          </Text>
        </li>
        <li>
          <Text>
            The last checked: <Span>{feedbackType.current}</Span>
          </Text>
        </li>
      </List>
    </section>
  );
};
