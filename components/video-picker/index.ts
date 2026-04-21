import { formatDuration, formatFileSize } from '@/utils/format'
import type { VideoAsset } from '@/types/task'

Component({
  properties: {
    value: {
      type: Object as unknown as WechatMiniprogram.PropertyOption<VideoAsset | undefined>,
      value: undefined
    }
  },

  data: {
    durationText: '',
    sizeText: ''
  },

  observers: {
    value(value?: VideoAsset) {
      if (!value) {
        this.setData({
          durationText: '',
          sizeText: ''
        })
        return
      }

      this.setData({
        durationText: formatDuration(value.duration),
        sizeText: formatFileSize(value.size)
      })
    }
  },

  methods: {
    handlePickVideo() {
      wx.chooseMedia({
        count: 1,
        mediaType: ['video'],
        sourceType: ['album', 'camera'],
        camera: 'back',
        maxDuration: 60,
        success: (res) => {
          const file = res.tempFiles?.[0]
          if (!file || file.fileType !== 'video') {
            wx.showToast({
              title: '请选择视频文件',
              icon: 'none'
            })
            return
          }

          const payload: VideoAsset = {
            tempFilePath: file.tempFilePath,
            thumbTempFilePath: file.thumbTempFilePath || '',
            duration: file.duration || 0,
            size: file.size || 0,
            width: file.width || 0,
            height: file.height || 0
          }

          if (!payload.thumbTempFilePath) {
            wx.showToast({
              title: '未获取到视频缩略图，建议升级基础库后重试',
              icon: 'none',
              duration: 2400
            })
          }

          this.triggerEvent('picked', payload)
        },
        fail: () => {
          wx.showToast({
            title: '未选择视频',
            icon: 'none'
          })
        }
      })
    }
  }
})
