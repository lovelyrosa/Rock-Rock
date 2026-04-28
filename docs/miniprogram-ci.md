# 红点小程序 CI 使用说明

适用场景：公司机器不能安装微信开发者工具，但仍然想做小程序代码上传和预览。

这套方案基于 `miniprogram-ci`，把“上传预览”从微信开发者工具里拆出来，改成命令行执行。

## 目录

相关文件都已经放好：

- `miniprogram/package.json`
- `miniprogram/project.config.json`
- `miniprogram/scripts/miniprogram-ci.js`
- `miniprogram/.env.miniprogram-ci.example`

## 第一次配置

### 1. 安装依赖

进入 `miniprogram/` 目录：

```bash
npm install
```

### 2. 申请代码上传密钥

去微信小程序后台生成 **代码上传密钥**，把私钥文件保存到本地。

建议放在：

```text
miniprogram/keys/redpoint-upload.private.key
```

或者放到仓库外的任意安全位置，然后在环境变量里写绝对路径。

### 3. 配置环境变量

复制示例文件：

```bash
cp .env.miniprogram-ci.example .env.miniprogram-ci.local
```

然后填这几个值：

- `MP_CI_APPID`: 你的小程序真实 AppID
- `MP_CI_PRIVATE_KEY_PATH`: 代码上传密钥文件路径
- `MP_CI_ROBOT`: 机器人编号，默认 `1`

`MP_CI_VERSION` 和 `MP_CI_DESC` 现在可以不填。

脚本会优先尝试从当前 git 信息自动生成：

- `version`: `package.json` 版本号 + 提交计数
- `desc`: 最近相关提交的短 SHA + commit message

如果当前目录拿不到 git 提交信息，就自动回退到日期戳。

### 4. 如果要顺手兼容开发者工具

当前 `project.config.json` 里写的是 `touristappid`，这样仓库可以直接提交。

如果你以后在家要导入微信开发者工具，可以把 `miniprogram/project.config.json` 里的 `appid` 改成真实值，或者在本地再配一份 `project.private.config.json`。

## 可用命令

### 检查配置

```bash
npm run ci:doctor
```

会检查：

- `miniprogram-ci` 是否安装
- `project.config.json` 是否存在
- `MP_CI_APPID` 是否已配置
- 私钥路径是否存在

### 生成预览二维码

```bash
npm run ci:preview
```

默认会把二维码图片输出到：

```text
miniprogram/.ci-artifacts/preview-qrcode.png
```

也可以临时覆盖参数：

```bash
npm run ci:preview -- --page pages/index/index --desc "company preview"
```

常用可选参数：

- `--page`: 指定打开页面，比如 `pages/index/index`
- `--desc`: 预览备注
- `--robot`: 指定机器人编号
- `--qrcode-format`: `image` 或 `terminal`
- `--out`: 二维码输出路径
- `--no-git-meta`: 关闭自动读取 git 元数据

### 一键预览首页

```bash
npm run ci:preview:index
```

这个命令会直接：

- 固定预览页为 `pages/index/index`
- 固定二维码输出到 `miniprogram/.ci-artifacts/preview-index-qrcode.png`
- 继续沿用自动生成的 `version/desc`

### 上传代码

```bash
npm run ci:upload
```

也可以手动指定版本和备注：

```bash
npm run ci:upload -- --version 0.1.1 --desc "home polish"
```

## 推荐工作流

### 在公司

- 改 `miniprogram/` 代码
- 浏览器看 `demos/web/index.html`
- 先跑 `npm run ci:doctor`
- 首页改动优先跑 `npm run ci:preview:index`
- 用 `npm run ci:preview` 生成二维码
- 真机扫码看效果
- 需要时再 `npm run ci:upload`

### 在家

- 用微信开发者工具做路由、接口和真机联调
- 大改完后继续保留这套 CI 脚本做上传

## 注意事项

- `miniprogram/.env.miniprogram-ci.local` 已加入 `.gitignore`，不要提交真实 AppID 和私钥路径。
- `miniprogram/keys/` 和 `.ci-artifacts/` 也已忽略，不会进仓库。
- 如果小程序后台开启了 IP 白名单，记得把公司出口 IP 加进去。
- 如果你后面开始用 npm 包，这套脚本还能继续用，不需要换工作流。
