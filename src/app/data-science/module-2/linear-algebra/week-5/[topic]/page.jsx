import { createTopicPage } from "../../createTopicPage";
import { answerVisuals } from "../answer-visuals";
import { topics, weekPath } from "../content";
import { explorations } from "../explorations";

const topicPage = createTopicPage({
  topics,
  weekPath,
  weekLabel: "Week 5",
  explorations,
  answerVisuals,
});

export const generateStaticParams = topicPage.generateStaticParams;
export const generateMetadata = topicPage.generateMetadata;
export default topicPage.TopicPage;
