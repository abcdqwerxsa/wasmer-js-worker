# Wasmer JS Worker 正确配置示例

两种可以正确部署到 Wasmer Edge 的 JS Worker 配置方式。

## 背景

官方示例 `js-service-worker-example` 已过时（2023年），使用了已废弃的 `wasmer-winter` 命令，导致部署失败。

## 官方模板的问题

```toml
# ❌ 错误配置 (官方模板)
module = "wasmer/winterjs:wasmer-winter"  # 命令不存在
main-args = ["/src/index.js"]              # 缺少 serve 命令
```

## 解决方案

### 方法1: ENV 配置方式

```toml
# ✅ 正确配置
module = "wasmer/winterjs:winterjs"
[command.annotations.wasi]
env = ["JS_PATH=/src/index.js"]
main-args = ["/src/index.js"]
```

### 方法2: Serve 命令方式 (推荐)

```toml
# ✅ 正确配置
module = "wasmer/winterjs:winterjs"
[command.annotations.wasi]
main-args = ["serve", "/src/index.js"]
```

## 快速开始

```bash
# 选择一种方法
cd examples/method-2-serve-command

# 修改 wasmer.toml 中的 package name
# 复制 app.yaml.example 为 app.yaml 并填入你的信息

# 本地测试
wasmer run . --net

# 部署
wasmer deploy
```

## 关键修改点

| 原配置 | 修改为 |
|--------|--------|
| `"wasmer/winterjs" = "*"` | `"wasmer/winterjs" = "1.2.0"` |
| `module = "wasmer/winterjs:wasmer-winter"` | `module = "wasmer/winterjs:winterjs"` |
| `main-args = ["/src/index.js"]` | `main-args = ["serve", "/src/index.js"]` |

## 参考链接

- [Wasmer Edge 文档](https://docs.wasmer.io/edge/guides/js-wintercg)
- [WinterJS 运行时](https://wasmer.io/wasmer/winterjs)
