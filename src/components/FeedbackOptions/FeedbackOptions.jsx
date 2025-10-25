import { Buttons, Btn } from "./FeedbackOptions.js";

import { FeedbackContext } from "../../contexts/FeedbackContext.jsx";
import React, { useContext } from "react";

export const FeedbackOptions = () => {
  const { countFeedbackToState } = useContext(FeedbackContext);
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
