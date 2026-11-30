# 星河购票 · 安卓 App 工程

这是「星河购票」的完整安卓工程：3D 选座、模拟购票、电子票、检票、2027 赛季实时售票和候补都打包在 App 里。场馆、赛事、订单都是虚构的，支付为模拟，不会真实扣款。

## 方法一：云端自动打包（不用装任何软件，推荐）

1. 注册并登录 github.com，右上角「+」→ **New repository**，名字随便填（如 xinghe-tickets），选 **Private**，点 Create。
2. 在新仓库页面点 **uploading an existing file**，把解压后 `XingheTickets` 文件夹里的**所有内容**（包括 `.github` 文件夹）拖进去，点 **Commit changes**。
   - 如果网页拖拽漏掉了以点开头的 `.github` 文件夹：在仓库里点 **Add file → Create new file**，文件名填 `.github/workflows/build-apk.yml`，把本工程同名文件的内容粘贴进去，提交。
3. 点仓库顶部 **Actions**，会看到「打包星河购票 APK」正在运行（没自动运行就点它 → **Run workflow**）。约 5–8 分钟变成绿色对勾。
4. 点进这次运行，页面底部 **Artifacts** 里下载「星河购票-apk」，解压得到 `app-debug.apk`。

## 方法二：用 Android Studio 打包（约 10 分钟，第一次会久一点）

1. 在电脑上安装 **Android Studio**（官网 developer.android.com/studio，免费，Windows / Mac 都可以）。
2. 打开 Android Studio → **Open** → 选择解压后的 `XingheTickets` 文件夹。
3. 等右下角的 Gradle 同步完成（第一次需要联网下载组件，几分钟）。如果提示安装 SDK 或升级插件，点同意即可。
4. 顶部菜单 **Build → Build App Bundle(s) / APK(s) → Build APK(s)**。
5. 完成后右下角弹出提示，点 **locate**，找到 `app-debug.apk`。

## 安装到华为手机（HarmonyOS 5 / 6，用卓易通）

1. 打开华为「应用市场」，搜索 **卓易通**，安装。
2. 把 `app-debug.apk` 发到手机：电脑登录微信，发到「文件传输助手」，手机上下载；或用华为分享、数据线拷到手机。
3. 打开 **卓易通**，在卓易通里找到并点开 `app-debug.apk`（可以在卓易通的文件/安装包入口里选这个文件），按提示安装。
4. 安装完成后，「星河购票」出现在卓易通里（部分版本也会在桌面生成图标），点开即可使用。第一次打开需要联网。

HarmonyOS 4.x 及更早的华为手机：直接点开 apk 安装即可，提示「外部来源应用」时选择允许。

## 安装到其他安卓手机

- 把 `app-debug.apk` 发到安卓手机（微信文件传输助手、数据线、网盘都可以），点开安装。
- 第一次安装时手机会提示「允许安装未知来源应用」，按提示允许即可。
- 或者用数据线连接手机、打开 USB 调试，直接在 Android Studio 里点绿色 ▶ 运行，会自动装到手机上。

## 使用说明

- 第一次打开需要联网（加载 3D 引擎），之后会缓存。
- 订单、电子票、候补记录保存在 App 自己的存储里，卸载 App 会清空。
- 手机返回键：先关闭当前弹窗或座位视角，再按一次退出 App。

## 想改内容

- 页面全部在 `app/src/main/assets/www/index.html`，改完重新 Build APK 即可。
- App 名称在 `app/src/main/res/values/strings.xml`，图标在 `app/src/main/res/mipmap-*`。
- 每次发新版，把 `app/build.gradle` 里的 `versionCode` 加 1，手机上就能覆盖安装。

## 发布到应用商店

`app-debug.apk` 适合自己和朋友安装。要上架应用市场，需要在 Android Studio 里用 **Build → Generate Signed App Bundle / APK** 生成正式签名包，并按各应用市场要求提交审核。
