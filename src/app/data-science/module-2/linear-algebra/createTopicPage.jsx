import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { TopicLesson } from "./TopicLesson";

export function createTopicPage({ topics, weekPath, weekLabel, explorations, answerVisuals, lessonContent }) {
  function generateStaticParams() {
    return topics.map(({ id }) => ({ topic: id }));
  }

  async function generateMetadata({ params }) {
    const { topic } = await params;
    const lesson = topics.find(({ id }) => id === topic);
    if (!lesson) notFound();

    return pageMetadata({
      title: lesson.title,
      description: `Learn ${lesson.title.toLowerCase()} with a worked example and practice question.`,
      path: `${weekPath}/${lesson.id}`,
    });
  }

  async function TopicPage({ params }) {
    const { topic } = await params;
    const index = topics.findIndex(({ id }) => id === topic);
    if (index === -1) notFound();

    return (
      <TopicLesson
        lesson={topics[index]}
        nextTopic={topics[index + 1]}
        exploration={explorations[topic]}
        answerVisual={answerVisuals[topic]}
        weekLabel={weekLabel}
        weekPath={weekPath}
      >
        {lessonContent?.[topic]}
      </TopicLesson>
    );
  }

  return { TopicPage, generateMetadata, generateStaticParams };
}
