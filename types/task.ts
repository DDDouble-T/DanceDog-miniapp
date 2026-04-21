export type TaskStatus = 'idle' | 'uploaded' | 'queued' | 'processing' | 'done' | 'failed'

export type AnonymizeStyle = 'mosaic' | 'blur' | 'silhouette' | 'color_doll' | 'neon_outline'

export interface VideoAsset {
  tempFilePath: string
  thumbTempFilePath: string
  duration: number
  size: number
  width: number
  height: number
}

export interface RelativeBox {
  x: number
  y: number
  w: number
  h: number
}

export interface PixelBox {
  x: number
  y: number
  w: number
  h: number
}

export interface DraftTask {
  id: string
  sourceVideo: VideoAsset
  selectedBox?: RelativeBox
  reservedStyle?: AnonymizeStyle
  status: TaskStatus
  createdAt: number
}

export interface ResultTask extends DraftTask {
  resultVideoPath: string
  coverImagePath?: string
}
