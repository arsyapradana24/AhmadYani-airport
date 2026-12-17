import type { GuideCategory, GuideTopic } from '../data/guide';

export function filterGuideTopics(
  topics: GuideTopic[],
  category: GuideCategory,
  query: string,
): GuideTopic[] {
  const normalizedQuery = query.trim().toLowerCase();

  return topics.filter((topic) => {
    if (topic.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const sectionText = topic.sections
      .map((sec) => {
        const subBullets = sec.subBulletsAfterStepIndex
          ? Object.values(sec.subBulletsAfterStepIndex).flat().join(' ')
          : '';
        return [
          sec.title,
          ...(sec.steps ?? []),
          ...(sec.paragraphs ?? []),
          sec.warningNote ?? '',
          subBullets,
        ].join(' ');
      })
      .join(' ');

    const fullText = `${topic.title} ${topic.summary} ${sectionText}`.toLowerCase();
    return fullText.includes(normalizedQuery);
  });
}
