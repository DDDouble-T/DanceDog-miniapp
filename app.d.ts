/// <reference path="./typings/index.d.ts" />

interface IAppOption {
  globalData: {
    currentDraftId: string
  }
  onLaunch?: () => void
}
