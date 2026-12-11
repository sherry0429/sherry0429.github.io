---
layout: post
title: "动态规划：状态定义、转移与边界"
description: "以最长公共子序列为例，说明动态规划的状态定义、转移方程、边界条件和实现方式。"
tags: [Algorithms, DynamicProgramming, Go]
---

动态规划把问题拆成可复用的子问题。关键是定义状态、写出转移方程、确定边界条件，并按依赖顺序计算。

## 方法

状态要能描述子问题的结果，转移要覆盖所有选择，边界要处理空输入和最小规模。计算顺序要保证依赖的状态已经求出。

以最长公共子序列为例，`dp[i][j]` 表示两个前缀的最长公共子序列长度。字符相等时，长度加一；字符不同时，取两个方向的最大值。

时间复杂度为 `O(nm)`，空间复杂度为 `O(nm)`。如果只需要长度，可以压缩到一维数组。

## Go 代码

```go
package main

import "fmt"

func lcs(a, b string) int {
    n, m := len(a), len(b)
    dp := make([][]int, n+1)
    for i := range dp {
        dp[i] = make([]int, m+1)
    }

    for i := 1; i <= n; i++ {
        for j := 1; j <= m; j++ {
            if a[i-1] == b[j-1] {
                dp[i][j] = dp[i-1][j-1] + 1
            } else if dp[i-1][j] > dp[i][j-1] {
                dp[i][j] = dp[i-1][j]
            } else {
                dp[i][j] = dp[i][j-1]
            }
        }
    }

    return dp[n][m]
}

func main() {
    fmt.Println(lcs("ABCBDAB", "BDCABA"))
}
```

## 注意点

状态定义不清会导致转移遗漏；边界条件不完整会导致越界或错误结果。二维 DP 可以用滚动数组降低空间，但要注意覆盖顺序。对于大规模输入，还要评估状态数量和常数开销。
