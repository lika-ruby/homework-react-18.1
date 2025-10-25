import { List, Title, Text, Span } from "./Statistics.js";

export const Statistics = ({
  good,
  neutral,
  bad,
  total,
  positivePercentage,
  feedbackType,
}) => {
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
            The last checked: <Span>{feedbackType}</Span>
          </Text>
        </li>
      </List>
    </section>
  );
};
