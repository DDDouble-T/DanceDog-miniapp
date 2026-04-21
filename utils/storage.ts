import type { DraftTask, ResultTask } from '@/types/task'

const DRAFT_KEY_PREFIX = 'dance_draft_'
const RESULT_KEY_PREFIX = 'dance_result_'

export function saveDraftTask(task: DraftTask) {
  wx.setStorageSync(`${DRAFT_KEY_PREFIX}${task.id}`, task)
}

export function getDraftTask(id: string): DraftTask | undefined {
  return wx.getStorageSync(`${DRAFT_KEY_PREFIX}${id}`) as DraftTask | undefined
}

export function saveResultTask(task: ResultTask) {
  wx.setStorageSync(`${RESULT_KEY_PREFIX}${task.id}`, task)
}

export function getResultTask(id: string): ResultTask | undefined {
  return wx.getStorageSync(`${RESULT_KEY_PREFIX}${id}`) as ResultTask | undefined
}
