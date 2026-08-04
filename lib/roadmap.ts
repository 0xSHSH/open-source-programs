import roadmapData from '@/data/roadmap.json';
import type { RoadmapStage } from '@/types';

const stages = (roadmapData as RoadmapStage[]).sort((a, b) => a.order - b.order);

export function getRoadmapStages(): RoadmapStage[] {
  return stages;
}

export function getRoadmapStage(id: string): RoadmapStage | undefined {
  return stages.find((stage) => stage.id === id);
}

export function getRoadmapChecklistTotal(): number {
  return stages.reduce((total, stage) => total + stage.checklist.length, 0);
}

export function getRoadmapStats() {
  return {
    stages: stages.length,
    checklistItems: getRoadmapChecklistTotal(),
    projects: stages.reduce((total, stage) => total + stage.projects.length, 0),
    repos: stages.reduce((total, stage) => total + stage.repos.length, 0),
    resources: stages.reduce(
      (total, stage) => total + stage.videos.length + stage.articles.length,
      0,
    ),
  };
}
