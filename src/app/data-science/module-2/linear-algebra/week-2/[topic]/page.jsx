import { createTopicPage } from "../../createTopicPage";
import { MatrixFundamentals } from "../MatrixFundamentals";
import { answerVisuals } from "../answer-visuals";
import { topics, weekPath } from "../content";
import { explorations } from "../explorations";

const topicPage = createTopicPage({
  topics,
  weekPath,
  weekLabel: "Week 2",
  explorations,
  answerVisuals,
  lessonContent: { "matrix-fundamentals": <MatrixFundamentals /> },
});

export const generateStaticParams = topicPage.generateStaticParams;
export const generateMetadata = topicPage.generateMetadata;
export default topicPage.TopicPage;
