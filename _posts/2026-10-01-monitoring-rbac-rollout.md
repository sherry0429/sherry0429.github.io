---
layout: post
title: "监控 Pod 的 RBAC、滚动更新与故障处理"
description: "整理节点监控 DaemonSet 的权限、升级和故障处理流程，保证采集连续性和集群安全。"
tags: [Kubernetes, Monitoring, Security]
---

节点监控 DaemonSet 需要长期运行，升级和故障处理会直接影响指标连续性。权限、滚动更新和故障恢复要一起设计。

## RBAC

如果采集器需要读取 Kubernetes API，例如列出节点、Pod 或事件，就要使用 ServiceAccount、ClusterRole 和 ClusterRoleBinding。权限只授予需要的资源和动词，避免使用 `cluster-admin`。

对于只采集宿主指标的 agent，可以不访问 API，减少权限面。需要访问 API 时，优先使用 watch 和缓存，降低请求频率。

## 滚动更新

DaemonSet 更新要限制 `maxUnavailable`，先在小范围节点验证新版本，再扩大范围。更新期间要监控 Pod 就绪状态、指标上报和错误率。新版本出现问题时，要能快速回滚。

## 健康检查

为采集器提供 readiness 和 liveness 探针。readiness 失败时停止接收流量或标记不可用；liveness 失败时重启容器。探针要避免依赖外部服务，防止网络抖动导致误重启。

## 故障处理

- 节点不可达时，确认 DaemonSet Pod 是否在其他节点重建；
- 采集失败时，区分权限、路径、网络和版本问题；
- 指标断点时，检查采集器日志、宿主路径和 cgroup 结构；
- 节点排空或重启后，确认本地缓存和状态文件可以恢复；
- 升级失败时，使用历史版本和回滚策略。

## 告警设计

告警要区分“采集器不可用”和“节点指标异常”。采集器自身要有心跳、错误计数和延迟指标；节点指标告警要设置合理的持续时间和抑制规则。

## 小结

监控 DaemonSet 的稳定性依赖最小权限、受控升级和明确的故障处理流程。权限、探针、回滚和告警要一起纳入运维设计。
