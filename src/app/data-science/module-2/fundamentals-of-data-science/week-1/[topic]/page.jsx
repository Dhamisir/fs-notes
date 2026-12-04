import { createTopicPage } from "../../../linear-algebra/createTopicPage";
import { answerVisuals, explorations, topics } from "../content";

const topicPage = createTopicPage({
  topics,
  weekPath: "/data-science/module-2/fundamentals-of-data-science/week-1",
  weekLabel: "Week 1",
  explorations,
  answerVisuals,
});

export const generateStaticParams = topicPage.generateStaticParams;
export const generateMetadata = topicPage.generateMetadata;
export default topicPage.TopicPage;
