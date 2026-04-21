import type { DraftTask, RelativeBox, VideoAsset } from '@/types/task'
import { saveDraftTask, saveResultTask } from '@/utils/storage'
import { buildMockResultFromDraft } from '@/utils/mock'

Page({
  data: {
    videoAsset: undefined as VideoAsset | undefined,
    thumbnailPath: '',
    selectedBox: undefined as RelativeBox | undefined,
    canSubmit: false
  },

  handleVideoPicked(event: WechatMiniprogram.CustomEvent<VideoAsset>) {
    const videoAsset = event.detail
    this.setData({
      videoAsset,
      thumbnailPath: videoAsset.thumbTempFilePath,
      selectedBox: undefined
    })
    this.refreshCanSubmit()
  },

  handleBoxChange(event: WechatMiniprogram.CustomEvent<RelativeBox | undefined>) {
    this.setData({
      selectedBox: event.detail
    })
    this.refreshCanSubmit()
  },

  refreshCanSubmit() {
    const { videoAsset, selectedBox } = this.data
    this.setData({
      canSubmit: !!videoAsset && !!selectedBox
    })
  },

  handleSubmit() {
    const { videoAsset, selectedBox } = this.data

    if (!videoAsset) {
      wx.showToast({
        title: '请先选择视频',
        icon: 'none'
      })
      return
    }

    if (!selectedBox) {
      wx.showToast({
        title: '请先框选你本人',
        icon: 'none'
      })
      return
    }

    const draft: DraftTask = {
      id: `task_${Date.now()}`,
      sourceVideo: videoAsset,
      selectedBox,
      reservedStyle: 'mosaic',
      status: 'uploaded',
      createdAt: Date.now()
    }

    saveDraftTask(draft)

    // 当前先走 mock 结果，后面接后端时在这里替换成 createTask + pollTask
    const result = buildMockResultFromDraft(draft)
    saveResultTask(result)

    wx.navigateTo({
      url: `/pages/result/index?id=${draft.id}`
    })
  }
})
