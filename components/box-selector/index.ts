import type { PixelBox, RelativeBox } from '@/types/task'
import { percent } from '@/utils/format'

type Point = {
  x: number
  y: number
}

Component({
  properties: {
    imageSrc: {
      type: String,
      value: ''
    },
    value: {
      type: Object as unknown as WechatMiniprogram.PropertyOption<RelativeBox | undefined>,
      value: undefined
    }
  },

  data: {
    originalWidth: 0,
    originalHeight: 0,
    displayHeightPx: 360,
    stageRect: {
      left: 0,
      top: 0,
      width: 0,
      height: 360
    },
    startPoint: null as Point | null,
    boxPx: {
      x: 0,
      y: 0,
      w: 0,
      h: 0
    } as PixelBox,
    hasBox: false,
    relativeBoxText: ''
  },

  lifetimes: {
    attached() {
      this.computeStageRect()
    }
  },

  pageLifetimes: {
    show() {
      this.computeStageRect()
    }
  },

  observers: {
    value(value?: RelativeBox) {
      if (!value) {
        this.setData({
          hasBox: false,
          relativeBoxText: '',
          boxPx: { x: 0, y: 0, w: 0, h: 0 }
        })
        return
      }

      const { stageRect } = this.data
      if (!stageRect.width || !stageRect.height) return

      const boxPx: PixelBox = {
        x: value.x * stageRect.width,
        y: value.y * stageRect.height,
        w: value.w * stageRect.width,
        h: value.h * stageRect.height
      }

      this.setData({
        hasBox: true,
        boxPx,
        relativeBoxText: this.formatRelativeBox(value)
      })
    }
  },

  methods: {
    async computeStageRect() {
      const query = this.createSelectorQuery()
      query.select('#stage').boundingClientRect()
      const res = await new Promise<WechatMiniprogram.BoundingClientRectCallbackResult | null>((resolve) => {
        query.exec((result) => {
          resolve((result?.[0] || null) as WechatMiniprogram.BoundingClientRectCallbackResult | null)
        })
      })

      if (res) {
        this.setData({
          stageRect: {
            left: res.left,
            top: res.top,
            width: res.width,
            height: res.height
          }
        })
      }
    },

    onImageLoad(event: WechatMiniprogram.ImageLoad) {
      const { width, height } = event.detail
      const { windowWidth } = wx.getWindowInfo()
      const horizontalPaddingPx = (24 + 24 + 24 + 24) / 2
      const stageWidth = Math.max(windowWidth - horizontalPaddingPx, 1)
      const displayHeightPx = Math.max((stageWidth * height) / width, 180)

      this.setData(
        {
          originalWidth: width,
          originalHeight: height,
          displayHeightPx
        },
        () => {
          this.computeStageRect()
        }
      )
    },

    onTouchStart(event: WechatMiniprogram.TouchEvent) {
      if (!this.data.imageSrc) return
      const point = this.normalizePoint(event.changedTouches[0])
      this.setData({
        startPoint: point,
        boxPx: { x: point.x, y: point.y, w: 0, h: 0 },
        hasBox: true
      })
    },

    onTouchMove(event: WechatMiniprogram.TouchEvent) {
      const { startPoint } = this.data
      if (!startPoint) return
      const current = this.normalizePoint(event.changedTouches[0])
      const nextBox = this.buildBoxFromPoints(startPoint, current)
      this.setData({
        boxPx: nextBox,
        hasBox: true
      })
    },

    onTouchEnd(event: WechatMiniprogram.TouchEvent) {
      const { startPoint, stageRect } = this.data
      if (!startPoint || !stageRect.width || !stageRect.height) return

      const end = this.normalizePoint(event.changedTouches[0])
      const boxPx = this.buildBoxFromPoints(startPoint, end)

      if (boxPx.w < 12 || boxPx.h < 12) {
        this.clearBox()
        return
      }

      const relativeBox: RelativeBox = {
        x: boxPx.x / stageRect.width,
        y: boxPx.y / stageRect.height,
        w: boxPx.w / stageRect.width,
        h: boxPx.h / stageRect.height
      }

      this.setData({
        startPoint: null,
        boxPx,
        hasBox: true,
        relativeBoxText: this.formatRelativeBox(relativeBox)
      })

      this.triggerEvent('change', relativeBox)
      this.triggerEvent('confirm', relativeBox)
    },

    clearBox() {
      this.setData({
        startPoint: null,
        hasBox: false,
        relativeBoxText: '',
        boxPx: { x: 0, y: 0, w: 0, h: 0 }
      })
      this.triggerEvent('change', undefined)
      this.triggerEvent('clear')
    },

    normalizePoint(touch: WechatMiniprogram.Touch) {
      const { stageRect } = this.data
      const x = this.clamp((touch.pageX || touch.clientX) - stageRect.left, 0, stageRect.width)
      const y = this.clamp((touch.pageY || touch.clientY) - stageRect.top, 0, stageRect.height)
      return { x, y }
    },

    buildBoxFromPoints(start: Point, end: Point): PixelBox {
      const x = Math.min(start.x, end.x)
      const y = Math.min(start.y, end.y)
      const w = Math.abs(end.x - start.x)
      const h = Math.abs(end.y - start.y)
      return { x, y, w, h }
    },

    clamp(value: number, min: number, max: number) {
      return Math.min(Math.max(value, min), max)
    },

    formatRelativeBox(box: RelativeBox) {
      return `${percent(box.x)}, ${percent(box.y)}, ${percent(box.w)}, ${percent(box.h)}`
    }
  }
})
