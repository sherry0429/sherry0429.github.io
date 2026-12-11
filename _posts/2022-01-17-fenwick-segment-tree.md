---
layout: post
title: "树状数组与线段树：区间查询与更新"
description: "介绍树状数组的前缀和、点更新和区间查询，并说明线段树在范围更新场景中的扩展。"
tags: [DataStructures, Algorithms, Go]
---

树状数组适合处理点更新和前缀和查询。它用低位索引组织数据，每次更新和查询都只访问少量节点。

## 原理

树状数组的第 `i` 个位置保存一段区间的和。更新时沿 `i + (i & -i)` 向上修改；查询前缀和时沿 `i - (i & -i)` 向下累加。

点更新和前缀查询的时间复杂度为 `O(log n)`，空间复杂度为 `O(n)`。区间和可以通过两个前缀和相减得到。

线段树支持更一般的区间更新和区间查询，但实现和空间开销更大。范围更新、区间最值和懒标记场景通常使用线段树。

## Go 代码

```go
package main

import "fmt"

type Fenwick struct {
    tree []int
    n    int
}

func NewFenwick(n int) *Fenwick {
    return &Fenwick{tree: make([]int, n+1), n: n}
}

func (f *Fenwick) Add(i, delta int) {
    for ; i <= f.n; i += i & -i {
        f.tree[i] += delta
    }
}

func (f *Fenwick) Sum(i int) int {
    total := 0
    for ; i > 0; i -= i & -i {
        total += f.tree[i]
    }
    return total
}

func (f *Fenwick) RangeSum(left, right int) int {
    if left > right {
        return 0
    }
    return f.Sum(right) - f.Sum(left-1)
}

func main() {
    f := NewFenwick(10)
    f.Add(3, 5)
    f.Add(7, 2)
    fmt.Println(f.RangeSum(1, 7))
}
```

## 注意点

树状数组的下标从 1 开始；更新和查询的边界要检查。位运算依赖二进制索引，调试时可以用小数组逐步验证。需要区间加、区间求和或区间最值时，选择线段树或带懒标记的结构。
