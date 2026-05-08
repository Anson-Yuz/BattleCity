## Context

项目在迁移到 OpenSpec 管理后，旧的文档仍然存在于 `docs/archive/` 和根目录，需要清理。

## Goals / Non-Goals

**Goals:**
- 删除所有已迁移到 OpenSpec 的旧文档
- 保持项目根目录整洁
- 确认没有遗留需要保留的文档

**Non-Goals:**
- 不删除 openspec 目录本身
- 不修改任何代码文件
- 不影响当前正在开发的 `replicate-original-fc` change

## Decisions

1. **先检查再删除**: 在删除任何文件前，先验证文件是否已迁移到 openspec
2. **保留 archive 目录结构**: 删除前先确认内容已在 openspec 中存在

## Risks / Trade-offs

| 风险 | 缓解 |
|------|------|
| 误删重要文档 | 先列出文件，确认后再删 |
| 误删正在使用的文件 | 检查文件是否有代码引用 |

## Open Questions

- `README.md` 是否需要保留？
- `opbn/` 目录是否在清理范围内？
