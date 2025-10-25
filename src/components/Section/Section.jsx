import { Statistics } from "../Statistics/Statistics.jsx";
import { FeedbackOptions } from "../FeedbackOptions/FeedbackOptions.jsx";
import { Notification } from "../Notification/Notification.jsx";
import { Title } from "./Section.js";

import { FeedbackContext } from "../../contexts/FeedbackContext.jsx";
import React, { useContext } from "react";

export const Section = ({ title }) => {
  const {
    good,
    neutral,
    bad,
    countTotalFeedback,
    countPositiveFeedbackPercentage,
    countFeedbackToState,
    feedbackType,
  } = useContext(FeedbackContext);

  const total = countTotalFeedback();
  const positivePercentage = countPositiveFeedbackPercentage();

  return (
    <section>
      <Title>{title}</Title>
      <FeedbackOptions countFeedbackToState={countFeedbackToState} />
      {!total ? (
        <Notification message="There is no feedback" />
      ) : (
        <Statistics
          good={good}
          neutral={neutral}
          bad={bad}
          total={total}
          positivePercentage={positivePercentage}
          feedbackType={feedbackType.current}
        />
      )}
    </section>
  );
};
