function formatDuration(seconds = 0) {
  const total = Math.max(0, Math.floor(seconds))
  const mm = String(Math.floor(total / 60)).padStart(2, '0')
  const ss = String(total % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

function formatFileSize(size = 0) {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`
  }
  return `${(size / 1024 / 1024).toFixed(1)} MB`
}

function percent(value) {
  return `${Math.round(value * 100)}%`
}

module.exports = {
  formatDuration,
  formatFileSize,
  percent
}
