export async function saveVideoToAlbum(filePath: string) {
  const granted = await ensureAlbumPermission()
  if (!granted) {
    throw new Error('未获得相册写入权限')
  }

  const localPath = filePath.startsWith('http')
    ? await downloadRemoteVideo(filePath)
    : filePath

  await wx.saveVideoToPhotosAlbum({ filePath: localPath })
}

async function ensureAlbumPermission(): Promise<boolean> {
  const settings = await wx.getSetting()
  const current = settings.authSetting['scope.writePhotosAlbum']

  if (current === true) {
    return true
  }

  if (current === false) {
    const modal = await wx.showModal({
      title: '需要相册权限',
      content: '保存视频到相册需要授权，请前往设置开启。'
    })
    if (!modal.confirm) {
      return false
    }
    const openRes = await wx.openSetting()
    return !!openRes.authSetting['scope.writePhotosAlbum']
  }

  try {
    await wx.authorize({ scope: 'scope.writePhotosAlbum' })
    return true
  } catch {
    return false
  }
}

async function downloadRemoteVideo(url: string): Promise<string> {
  const res = await wx.downloadFile({ url })
  if (res.statusCode !== 200) {
    throw new Error('视频下载失败')
  }
  return res.tempFilePath
}
