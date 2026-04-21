function buildMockResultFromDraft(draft) {
  return {
    ...draft,
    status: 'done',
    resultVideoPath: draft.sourceVideo.tempFilePath,
    coverImagePath: draft.sourceVideo.thumbTempFilePath
  }
}

module.exports = {
  buildMockResultFromDraft
}
