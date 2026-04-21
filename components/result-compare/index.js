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
    handleTabChange(event) {
      const tab = event.currentTarget.dataset.tab
      this.setData({
        activeTab: tab
      })
    }
  }
})
