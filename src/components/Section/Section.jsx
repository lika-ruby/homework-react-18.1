import { Statistics } from "../Statistics/Statistics.jsx";
import { FeedbackOptions } from "../FeedbackOptions/FeedbackOptions.jsx";
import { Notification } from "../Notification/Notification.jsx";
import { Title } from "./Section.js";

export const Section = ({
  good,
  neutral,
  bad,
  total,
  positivePercentage,
  countFeedbackToState,
  title,
}) => {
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
        />
      )}
    </section>
  );
};
