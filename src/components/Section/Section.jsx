import { Statistics } from "../Statistics/Statistics.jsx";
import { FeedbackOptions } from "../FeedbackOptions/FeedbackOptions.jsx";
import { Notification } from "../Notification/Notification.jsx";
import { Title } from "./Section.js";

import { FeedbackContext } from "../../contexts/FeedbackContext.jsx";
import React, { useContext } from "react";

export const Section = ({ title }) => {
  const { countTotalFeedback } = useContext(FeedbackContext);
  const total = countTotalFeedback();

  return (
    <section>
      <Title>{title}</Title>
      <FeedbackOptions />
      {!total ? (
        <Notification message="There is no feedback" />
      ) : (
        <Statistics />
      )}
    </section>
  );
};
