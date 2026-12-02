# 活动资料领取：Buttondown 配置交接

## 当前方案（2026-12-01 更新）

按网站负责人的最新决定，资料领取不再建设独立表单数据库或资料邮件后台。网站原生 HTML 表单直接 POST 到 Buttondown，个人信息进入订阅者 metadata；资源邮件由负责人在 Buttondown 配置发送逻辑。完整课件放在网站仓库，网页提供收不到邮件时的公开下载入口。

## 网址和文件

- 列表：`/resources/events`；杭州领取页：`/resources/events/hangzhou/2026`。中文加 `/zh`。
- PDF 源文件：`public/downloads/hangzhou-2026-slides.pdf`（原始完整课件，130 页，中文）。
- 发布后 PDF：`https://agenticdatastack.org/downloads/hangzhou-2026-slides.pdf`。
- 收不到资料邮件时，领取页与帮助页的折叠面板都提供同一个直接下载链接。该链接公开、可转发、没有有效期，不是鉴权下载。

## 已实现

- 原生表单提交到 `https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack`，在当前标签页处理 Buttondown 的确认、CAPTCHA 或错误；完成后可通过账号的重定向设置回到网站。
- 必填：姓名、邮箱、公司、默认不勾选的 Newsletter 同意；职位选填。
- 没有 fetch/no-cors，也不会用前端按钮跳转假装提交或发信成功。
- 帮助页不判断邮件已发送、订阅已确认或用户是否重复领取。实际结果以 Buttondown 为准。
- PDF 在 Next 导出和最终设计主题输出中均可访问。

## 表单字段

| 字段 | 提交字段名 |
|---|---|
| 邮箱 | email |
| 姓名 | metadata__full_name |
| 公司 | metadata__company |
| 职位 | metadata__job_title |
| 订阅同意 | metadata__newsletter_consent=agreed |
| 同意文案版本 | metadata__consent_version=2026-12-01 |
| 请求资料 | metadata__requested_resource=hangzhou-2026-slides |
| 资料地址 | metadata__resource_url=https://agenticdatastack.org/downloads/hangzhou-2026-slides.pdf |
| 页面语言 | metadata__preferred_language=zh 或 en |
| 活动标签 | tag=hangzhou-2026-resources |

Buttondown 存储的是订阅者资料；这不等于独立、不可变的逐次领取日志。重复申请和标签已存在时是否触发邮件，需要在 Buttondown 实际测试。

## 负责人在 Buttondown 配置

1. 核对订阅者 metadata、自定义字段及活动标签。网站已有必填校验，若需服务端强制要求，在 Buttondown 确认可配置范围；不要因此使普通首页和页脚的邮箱订阅被额外必填项阻断。
2. 开启邮箱确认；发送邮件不代表验证邮箱，用户点击确认链接后才算确认。
3. 为 `hangzhou-2026-resources` 资料申请配置发信逻辑，发送完整课件地址；如需要验证邮箱后才发资料，选择“已确认订阅”阶段并结合活动标识筛选。不要给普通 Newsletter 用户无差别发送杭州站课件。
4. 用自己的授权测试地址分别验证新订阅者、已有订阅者、待确认和曾退订用户。确认普通订阅继续可用，重复领取能得到预期处理。
5. 不要仅依赖“一次性欢迎邮件”覆盖已有订阅者的资料申请；具体活动自动化及账号套餐能力在 Buttondown 核实。
6. 网站正式发布后先确认 PDF 地址返回 200，再启用资料邮件。当前只推送分支，不会自动部署到官网；Buttondown 设置和邮件规则尚未由本次代码修改。

## 源码与构建

- `components/community/ResourceRequestForm.tsx`：原生提交字段。
- `components/community/ResourceDownloadFallback.tsx`：折叠公开下载。
- `components/community/ResourceRequestResult.tsx`：收信帮助及备用下载。
- `content/resource-delivery.json`：账号、标签、资料地址。
- `scripts/designer-theme/build.py`：保留资源表单，并复制 downloads 到最终静态输出。

`npm run build` 先 Next 静态导出再转换设计主题。网站仍发布于 GitHub Pages，无需添加应用服务器。普通 Newsletter 表单保持原有 Buttondown 行为。

## 官方参考

- 原生 POST、自定义 metadata、标签：https://docs.buttondown.com/building-your-subscriber-base
- 确认后的欢迎邮件：https://docs.buttondown.com/transactional-emails-welcome

未修改 Buttondown 账号设置，未使用真实地址提交测试，也未实际发送资料邮件。

## Buttondown 回跳设置补充（2026-12-02）

新增加通用 Newsletter 回跳页，同时适用于首页普通订阅和资料领取，避免全局跳转把普通订阅者误判成杭州资料申请者。

- 提交后的地址（subscription_redirect_url）：`https://agenticdatastack.org/newsletter/submitted`
- 邮箱确认后的地址（subscription_confirmation_redirect_url）：`https://agenticdatastack.org/newsletter/confirmed`
- 中文页分别是 `/zh/newsletter/submitted`、`/zh/newsletter/confirmed`；Buttondown 的全局设置选一种默认语言。也可本地临时测试 localhost 地址，但不要长期留在生产设置。

官网发布这些页面后，在 Buttondown 配置以上两个重定向。两种配置是 newsletter 级别，不能认为 hidden input 就能替代后台配置。目前表单在当前标签页进行原生 POST，便于 Buttondown 返回网站。未配置重定向前仍然会停留 Buttondown；该账号配置本次未修改。

回跳页不是订阅状态查询接口，也不代表资源邮件实际发送成功。首次订阅提示检查验证邮件，已确认的订阅者不应再次激活；资料发信逻辑依然由 Buttondown 自动化负责。已订阅者重复领取同一活动时标签可能早已存在，务必验证自动化是否支持重复触发。若需网站精确显示分支状态或完整记录每次申请，需要安全的服务端 API；不能把 Buttondown API key 放前端，不能靠邮箱格式或用户选择判断其订阅状态。

姓名等字段按官方 metadata__key 格式提交，前端结构检查通过但未读取账户记录验证入库。后台默认订阅者列表仅看到邮箱不等于 metadata 丢失。按官方文档，打开 Subscribers 里的对应订阅者，在三点菜单中进入 Notes，再找 Metadata；若该界面没有入口，应核对账号套餐与实际界面，或用安全的服务端 API 查询，不能声称已经保存。

官方设置字段：https://docs.buttondown.com/api-newsletters-update
