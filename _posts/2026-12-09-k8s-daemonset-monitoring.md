---
layout: post
title: "用自制 DaemonSet 做节点监控：从清单到落地"
description: "不依赖现成 exporter，自己写一个每节点运行的监控 Pod：hostNamespace、hostPath、RBAC、调度、升级和常见问题。"
tags: [Kubernetes, Monitoring, DaemonSet]
---

DaemonSet 的语义很明确：每个符合条件的节点上运行一个 Pod。它适合做节点级 agent，比如日志采集、网络插件、安全探针和监控采集器。本文用一个“自制监控 Pod”的例子，把清单、权限、调度和运维要点串起来。

## 先判断该不该用 DaemonSet

如果组件是全局单例，比如聚合网关、调度器或只跑一份的控制器，应该用 Deployment。DaemonSet 适合“每个节点都需要一份”的东西：采集宿主机的 CPU、内存、磁盘、网络、进程和内核指标，或者做节点级的策略执行。

自制监控 Pod 的意思是：镜像由你自己构建，采集逻辑由你控制，不直接依赖 node-exporter。好处是能采集业务特有的节点指标；代价是你要自己处理权限、兼容性和升级。

## 关键能力：宿主命名空间和宿主路径

节点监控通常需要宿主机的视图；容器自身的视图不够用。常见配置包括：

- `hostPID: true`：看到宿主机进程；
- `hostNetwork: true`：使用节点网络命名空间，方便访问节点本地服务或绑定固定端口；
- 挂载 `/proc`、`/sys`、`/var/log` 等宿主路径，最好只读；
- 必要时使用 `privileged` 或精细的 `capabilities`，优先选择后者。

这些能力会扩大 Pod 的权限边界，所以要遵循最小权限原则：能只读就只读，能不用 privileged 就不用，镜像里不要跑不必要的进程。

一个简化后的清单示例如下：

```yaml
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: node-monitor
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: node-monitor
  updateStrategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 10%
  template:
    metadata:
      labels:
        app: node-monitor
    spec:
      hostPID: true
      hostNetwork: true
      priorityClassName: system-node-critical
      tolerations:
        - key: node-role.kubernetes.io/control-plane
          operator: Exists
          effect: NoSchedule
        - key: node-role.kubernetes.io/master
          operator: Exists
          effect: NoSchedule
      containers:
        - name: collector
          image: registry.example.com/node-monitor:1.0.0
          securityContext:
            privileged: true
          resources:
            requests:
              cpu: 50m
              memory: 64Mi
            limits:
              cpu: 200m
              memory: 128Mi
          volumeMounts:
            - name: proc
              mountPath: /host/proc
              readOnly: true
            - name: sys
              mountPath: /host/sys
              readOnly: true
            - name: varlog
              mountPath: /host/var/log
              readOnly: true
          readinessProbe:
            httpGet:
              path: /healthz
              port: 9100
            initialDelaySeconds: 5
            periodSeconds: 10
      volumes:
        - name: proc
          hostPath:
            path: /proc
        - name: sys
          hostPath:
            path: /sys
        - name: varlog
          hostPath:
            path: /var/log
```

## 指标怎么暴露

监控 Pod 需要把指标暴露出来，常见做法是提供一个 `/metrics` 端点，然后由 Prometheus 通过 PodMonitor、ServiceMonitor 或注解发现来抓取。也可以主动 push 到远端网关，适合跨集群或边缘场景。

如果使用 Prometheus Operator，优先用 PodMonitor，避免为每个节点建一个 Service；如果必须用 Service，注意 `hostNetwork` 下的端口冲突和选择器范围。指标命名要稳定，标签要包含节点名、集群、区域和版本，方便聚合和告警。

## 权限和调度

如果采集器需要读取 Kubernetes API（比如列出节点、Pod 或事件），就要给它 ServiceAccount、ClusterRole 和 ClusterRoleBinding。权限只给需要的动词和资源，不要图省事给 `cluster-admin`。

调度方面，DaemonSet 默认会避开有污点的节点；如果你要采集控制平面节点，需要显式加 toleration。给 Pod 设置 `priorityClassName` 和资源 request，可以降低节点压力下被驱逐的概率。更新策略建议限制 `maxUnavailable`，先在一小批节点上验证，再逐步放开。

## 落地时的常见问题

- 宿主路径在不同发行版和容器运行时上可能不一致，镜像要做兼容和降级；
- `hostPID` 和 `privileged` 会带来安全审计问题，生产环境要明确边界；
- 采集器自身也会消耗资源，必须有限流和采样策略；
- 节点重启、kubelet 重启和 DaemonSet 滚动更新期间，指标会出现断点，告警要能区分“采不到”和“真的异常”；
- 日志不要打太满，否则节点磁盘会先于业务出问题；
- 容器里看到的 `/proc` 和 `/sys` 语义与宿主机不完全一样，采集前要确认挂载和命名空间行为。

## 小结

自制 DaemonSet 监控 Pod 的 YAML 只是表面；难点在权限边界、宿主兼容性、指标质量和升级策略。先把采集范围、指标契约和故障模型定清楚，再决定要不要上更复杂的采集框架。对多数集群来说，一个克制的节点 agent，加上规范的指标和告警，已经能解决大部分问题。
