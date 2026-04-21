const DRAFT_KEY_PREFIX = 'dance_draft_'
const RESULT_KEY_PREFIX = 'dance_result_'

function saveDraftTask(task) {
  wx.setStorageSync(`${DRAFT_KEY_PREFIX}${task.id}`, task)
}

function getDraftTask(id) {
  return wx.getStorageSync(`${DRAFT_KEY_PREFIX}${id}`)
}

function saveResultTask(task) {
  wx.setStorageSync(`${RESULT_KEY_PREFIX}${task.id}`, task)
}

function getResultTask(id) {
  return wx.getStorageSync(`${RESULT_KEY_PREFIX}${id}`)
}

module.exports = {
  saveDraftTask,
  getDraftTask,
  saveResultTask,
  getResultTask
}
