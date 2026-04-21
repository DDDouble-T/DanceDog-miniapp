import type { ResultTask } from '@/types/task'
import { getResultTask } from '@/utils/storage'
import { saveVideoToAlbum } from '@/utils/save-video'

Page({
  data: {
    taskId: '',
    statusText: '未加载',
    originalVideo: '',
    processedVideo: '',
    coverImage: ''
  },

  onLoad(query: Record<string, string>) {
    const taskId = query.id
    if (!taskId) {
      wx.showToast({
        title: '缺少任务 ID',
        icon: 'none'
      })
      return
    }

    const result = getResultTask(taskId)
    if (!result) {
      wx.showToast({
        title: '未找到任务结果',
        icon: 'none'
      })
      return
    }

    this.fillTask(result)
  },

  fillTask(task: ResultTask) {
    this.setData({
      taskId: task.id,
      statusText: task.status === 'done' ? '已完成' : task.status,
      originalVideo: task.sourceVideo.tempFilePath,
      processedVideo: task.resultVideoPath,
      coverImage: task.coverImagePath || task.sourceVideo.thumbTempFilePath || ''
    })
  },

  handleBackToEditor() {
    wx.navigateBack()
  },

  async handleSaveResult() {
    const { processedVideo } = this.data
    if (!processedVideo) {
      wx.showToast({
        title: '没有可保存的视频',
        icon: 'none'
      })
      return
    }

    wx.showLoading({
      title: '正在保存'
    })

    try {
      await saveVideoToAlbum(processedVideo)
      wx.hideLoading()
      wx.showToast({
        title: '已保存到相册',
        icon: 'success'
      })
    } catch (error) {
      wx.hideLoading()
      wx.showToast({
        title: error instanceof Error ? error.message : '保存失败',
        icon: 'none'
      })
    }
  }
})
