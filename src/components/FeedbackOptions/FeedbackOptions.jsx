import { Buttons, Btn } from "./FeedbackOptions.js";

export const FeedbackOptions = ({ countFeedbackToState }) => {
  return (
    <Buttons>
      <Btn id="good-btn" onClick={countFeedbackToState}>
        Good
      </Btn>
      <Btn id="neutral-btn" onClick={countFeedbackToState}>
        Neutral
      </Btn>
      <Btn id="bad-btn" onClick={countFeedbackToState}>
        Bad
      </Btn>
    </Buttons>
  );
};
