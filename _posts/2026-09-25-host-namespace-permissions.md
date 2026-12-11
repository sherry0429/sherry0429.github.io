---
layout: post
title: "hostPID、hostNetwork 与 hostPath：节点监控的权限模型"
description: "解释节点监控 Pod 使用宿主命名空间和宿主路径时的权限边界，以及降低风险的配置方式。"
tags: [Kubernetes, Security, Monitoring]
---

节点监控需要看到宿主机的进程、网络和文件系统。Kubernetes 提供 `hostPID`、`hostNetwork` 和 `hostPath` 等能力，但每项能力都会扩大 Pod 的权限范围。

## hostPID

`hostPID: true` 让 Pod 看到宿主机的进程命名空间。采集器可以读取宿主机进程列表、资源使用和启动参数。代价是进程可见范围扩大，容器内的 PID 语义与宿主机一致。

## hostNetwork

`hostNetwork: true` 让 Pod 使用节点网络命名空间。采集器可以访问节点本地服务，或绑定固定端口。多个使用宿主网络的 Pod 可能争用同一端口，需要提前规划。

## hostPath

`hostPath` 把宿主机目录挂载到容器。监控通常挂载 `/proc`、`/sys`、`/var/log`，并设置为只读。路径在不同发行版和容器运行时上可能不同，镜像要做兼容处理。

## 权限选择

优先使用只读挂载和精细的 `capabilities`，例如只保留 `SYS_PTRACE` 或 `NET_ADMIN`。只有在需要访问全部设备或内核接口时，才使用 `privileged`。`runAsNonRoot`、只读根文件系统和 `allowPrivilegeEscalation: false` 可以进一步降低风险。

## 审计和隔离

为监控 Pod 使用独立的 Namespace、ServiceAccount 和 NetworkPolicy；记录权限变更；定期检查 PodSecurity 准入策略。节点 agent 的权限范围要在文档中明确，避免后续扩展时无意放大。

## 小结

宿主命名空间和宿主路径提供了节点监控所需的能力，也带来了权限风险。按采集目标选择最小能力，配合只读挂载、能力裁剪和审计，能在功能和安全之间取得平衡。
