# 微信小程序前端 Demo（编辑页 + 结果页）

这是一个原生微信小程序 + TypeScript 的前端骨架，包含：

- 编辑页：上传视频、展示首帧缩略图、框选“我本人”
- 结果页：原视频 / 处理后视频对比、保存视频到相册
- 组件拆分：`video-picker`、`box-selector`、`result-compare`
- 结构预留：后续可直接加“匿名化样式选择”组件

## 页面路径

- 编辑页：`pages/editor/index`
- 结果页：`pages/result/index`

## 当前交互

1. 在编辑页选择一个视频
2. 使用首帧缩略图手指框选“我本人”
3. 点击“下一步，查看结果”
4. 跳转到结果页，默认用 mock 结果演示前后对比
5. 点击“保存结果视频”即可保存当前“处理后视频”

> 当前没有接后端，结果页里的“处理后视频”先复用了原视频地址，方便联调页面与交互。

## 后续接后端时建议替换的位置

- `pages/editor/index.ts` 的 `handleSubmit`
- `utils/mock.ts`
- `types/task.ts` 中的 `TaskStatus` / `AnonymizeStyle`

