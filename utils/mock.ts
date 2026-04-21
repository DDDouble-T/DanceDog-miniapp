import type { DraftTask, ResultTask } from '@/types/task'

export function buildMockResultFromDraft(draft: DraftTask): ResultTask {
  return {
    ...draft,
    status: 'done',
    resultVideoPath: draft.sourceVideo.tempFilePath,
    coverImagePath: draft.sourceVideo.thumbTempFilePath
  }
}
