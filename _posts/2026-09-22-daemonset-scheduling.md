---
layout: post
title: "DaemonSet 的调度、污点与优先级"
description: "说明 DaemonSet 如何选择节点、处理控制平面污点，以及用优先级和更新策略保证节点 agent 稳定运行。"
tags: [Kubernetes, DaemonSet]
---

DaemonSet 的调度行为与普通 Deployment 不同。它要为每个符合条件的节点创建一个 Pod，因此节点选择、污点容忍和优先级配置会直接影响覆盖范围。

## 节点选择

可以用 `nodeSelector` 或 `nodeAffinity` 限制目标节点，例如只覆盖特定架构、区域或节点池。选择范围过窄会导致部分节点没有 agent；范围过宽会增加资源消耗。

## 污点与容忍

控制平面节点通常带有 `NoSchedule` 污点。要覆盖这些节点，需要为 DaemonSet 添加对应的 toleration，例如 `node-role.kubernetes.io/control-plane`。容忍范围要明确，避免无关节点被覆盖。

## 优先级和资源

节点 agent 通常需要持续运行。可以设置较高的 `priorityClassName`，并给出合理的 CPU、内存 request 和 limit。资源 request 过低会导致节点压力下被驱逐；过高会影响业务 Pod 调度。

## 更新策略

DaemonSet 支持滚动更新。可以设置 `maxUnavailable` 控制同时更新的节点数量，先在小范围节点验证，再扩大范围。更新期间要监控 agent 的健康状态和指标连续性。

## 节点排空与维护

节点排空时，DaemonSet Pod 会被驱逐并在其他节点重建。维护窗口内要确认 agent 的本地缓存、日志缓冲和状态文件是否能安全重建。

## 小结

DaemonSet 的调度配置决定了覆盖范围和稳定性。节点选择、污点容忍、优先级、资源请求和更新策略需要一起设计，才能保证每个目标节点都有可用的 agent。
