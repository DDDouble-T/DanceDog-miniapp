Component({
  properties: {
    originalVideo: {
      type: String,
      value: ''
    },
    processedVideo: {
      type: String,
      value: ''
    },
    coverImage: {
      type: String,
      value: ''
    }
  },

  data: {
    activeTab: 'after'
  },

  methods: {
    handleTabChange(event: WechatMiniprogram.BaseEvent) {
      const tab = event.currentTarget.dataset.tab as 'before' | 'after'
      this.setData({
        activeTab: tab
      })
    }
  }
})
