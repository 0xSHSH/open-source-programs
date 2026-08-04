'use client';

import { useCallback, useMemo } from 'react';
import { STORAGE_KEYS } from '@/constants';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { RoadmapStage } from '@/types';

export function useRoadmapProgress(stages: RoadmapStage[]) {
  const { value, setValue, hydrated } = useLocalStorage<Record<string, boolean>>(
    STORAGE_KEYS.roadmapProgress,
    {},
  );

  const toggle = useCallback(
    (itemId: string) => setValue((current) => ({ ...current, [itemId]: !current[itemId] })),
    [setValue],
  );

  const stats = useMemo(() => {
    const perStage = stages.map((stage) => {
      const done = stage.checklist.filter((item) => value[stage.id + ':' + item.id]).length;
      return {
        id: stage.id,
        done,
        total: stage.checklist.length,
        percent: stage.checklist.length ? Math.round((done / stage.checklist.length) * 100) : 0,
      };
    });
    const done = perStage.reduce((sum, stage) => sum + stage.done, 0);
    const total = perStage.reduce((sum, stage) => sum + stage.total, 0);
    return {
      perStage,
      done,
      total,
      percent: total ? Math.round((done / total) * 100) : 0,
    };
  }, [stages, value]);

  return {
    checked: value,
    isChecked: (stageId: string, itemId: string) => Boolean(value[stageId + ':' + itemId]),
    toggle,
    reset: () => setValue({}),
    stats,
    hydrated,
  } as const;
}
