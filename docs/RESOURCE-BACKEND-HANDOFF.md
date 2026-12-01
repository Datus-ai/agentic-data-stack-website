# 资料领取后台接入交接

本分支包含活动回顾、讲者个人页、首页调整，以及资料领取的完整前端展示。尚未接入真实提交、个人信息保存、订阅同步或资料邮件发送。

## 页面与源码

- 领取页：`/resources/events/hangzhou/2026`，中文加 `/zh` 前缀。
- 状态页：领取页下的 `/request/success`、`/request/error`、`/request/existing`、`/request/expired`。
- 表单：`components/community/ResourceRequestForm.tsx`。
- 状态页：`components/community/ResourceRequestResult.tsx`。
- 资料展示：`components/community/EventResourcePage.tsx`。
- 配置：`content/resource-delivery.json`。修改 enabled 不会自动接通后台。

## 当前演示行为

姓名、邮箱、手机、公司必填，职位选填；订阅同意必填且默认不勾选。通过浏览器校验后仅跳转成功预览页，不发送、保存或缓存填写值。重复领取、失败、过期及重发均为展示状态，不能视为后台返回结果。

## 需要接入

请提供表单承载、提交和信息写入位置的方案，并实现：

1. 服务端校验、个人信息与领取记录保存，记录活动、资料及订阅同意。
2. 用户同意后由 Buttondown 处理 Newsletter 订阅；已有订阅者仍可领取。
3. 完整课件 PDF 的存储及邮件发送，用户从邮件获得下载链接。
4. 成功、失败、重复领取、重新发送、链接过期的真实状态。
5. 管理员查看和导出领取记录。

具体后台服务、数据存储、邮件和文件服务由工程师确定。完整课件是单个 130 页中文 PDF，未放进公开静态目录或本仓库，需要另外提供并上传到选定的文件存储。网站内已公开的十张文章配图不是完整下载文件。

## 构建注意

最终上线页面由 Next.js 静态导出后再经设计主题转换生成：`npm run build`。GitHub Pages 当前不提供应用服务端接口，需要另行接入后台。

除了 React 表单，请同时修改 `scripts/designer-theme/assets/site.js` 中的 `Frontend-only resource flow` 处理器；最终设计主题页面不使用 React 的表单事件处理。结果页的演示重发也在该文件中。接通真实服务时移除演示提示，仅在真实请求成功后展示成功状态。

`scripts/designer-theme/build.py` 的 `forms()` 会跳过 `.resource-request-form`，以免被普通 Newsletter 处理覆盖；请保留该区分。普通首页／页脚 Newsletter 已使用原有 Buttondown 原生订阅表单，不要使其依赖资料领取接口。

详细前期调研见 `docs/RESOURCE-DELIVERY.md`，仅作参考，不限制工程师的具体方案。

## 本地查看

`npm run dev` 构建后启动 `http://localhost:8001`。仅做静态预览可在构建后运行 `python3 scripts/preview-designer.py --port 8001`。

`/preview/video` 为用户提供的随机 B 站视频嵌入测试页（noindex），不是真实杭州回放。浏览器实际播放未完成验证。
