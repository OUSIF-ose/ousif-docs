# 网站上线

> 写给管理 `ousif.usys.fun` 服务器的人。脚本先备份，再覆盖同名文件，不删除任何文件。

## 1. 准备安装包

在自己电脑上执行，得到 `ousif-site.tar.gz`：

```bash
cd site
npm ci
npm test
tar czf ousif-site.tar.gz -C . dist -C deploy deploy.sh
```

## 2. 传到服务器并安装

把 `端口`、`用户` 和 `服务器地址` 换成实际的值。密码只在自己的终端里输入。

```bash
scp -P 端口 ousif-site.tar.gz 用户@服务器地址:/tmp/
ssh -p 端口 用户@服务器地址
mkdir -p /tmp/ousif-site && tar xzf /tmp/ousif-site.tar.gz -C /tmp/ousif-site
sudo bash /tmp/ousif-site/deploy.sh
```

脚本会自己找到网站目录，显示出来并询问，输入 `yes` 才继续。它做三件事：

1. 把整个目录备份到 `/var/backups/ousif-site/`。
2. 把现在的首页另存为 `index-日期.html`，旧首页和它的功能仍然能打开。
3. 复制新文件。

找不到或找到多个目录时，把目录写在后面：`sudo bash /tmp/ousif-site/deploy.sh /实际/目录`。不知道目录时，用 `sudo nginx -T | grep -n -A5 'new'` 查看 Nginx 的配置。

## 3. 检查

- 打开 https://ousif.usys.fun/new/ ，看到新首页。浏览器可能缓存了旧页面，按 Ctrl+F5 刷新。
- 点“下载”页的 Word 文件，确认还能下载。

## 4. 退回旧版

```bash
sudo bash /tmp/ousif-site/deploy.sh --rollback
```

它用最近一次备份恢复首页。新增加的页面会留在服务器上，但首页不再指向它们。
