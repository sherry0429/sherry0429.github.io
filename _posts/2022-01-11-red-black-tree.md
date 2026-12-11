---
layout: post
title: "红黑树：性质、旋转与插入修复"
description: "介绍红黑树的颜色约束、旋转操作和插入修复流程，并给出 Go 实现。"
tags: [DataStructures, Algorithms, Go]
---

红黑树是一种带颜色约束的二叉搜索树。它通过颜色和旋转维持近似平衡，保证查找、插入和删除的对数复杂度。

## 性质

红黑树要求根节点为黑色、红节点的子节点为黑色、从任意节点到叶子的路径包含相同数量的黑节点。插入和删除后，需要通过旋转和重新着色恢复这些性质。

## 旋转

左旋和右旋改变父子关系，同时保持二叉搜索树的中序顺序。旋转是修复局部结构的基础操作。

## 插入修复

新节点先染成红色，再根据父节点和叔节点的颜色处理。父节点为黑色时无需修复；父节点为红色时，需要重新着色或旋转。修复过程沿祖先链向上，直到根节点。

查找、插入和删除的时间复杂度为 `O(log n)`，空间复杂度为 `O(n)`。

## Go 代码

```go
package main

import "fmt"

type rbColor bool

const (
    red   rbColor = true
    black rbColor = false
)

type rbNode struct {
    key    int
    color  rbColor
    left   *rbNode
    right  *rbNode
    parent *rbNode
}

type rbTree struct {
    root *rbNode
}

func (t *rbTree) rotateLeft(x *rbNode) {
    y := x.right
    if y == nil {
        return
    }
    x.right = y.left
    if y.left != nil {
        y.left.parent = x
    }
    y.parent = x.parent
    if x.parent == nil {
        t.root = y
    } else if x == x.parent.left {
        x.parent.left = y
    } else {
        x.parent.right = y
    }
    y.left = x
    x.parent = y
}

func (t *rbTree) rotateRight(x *rbNode) {
    y := x.left
    if y == nil {
        return
    }
    x.left = y.right
    if y.right != nil {
        y.right.parent = x
    }
    y.parent = x.parent
    if x.parent == nil {
        t.root = y
    } else if x == x.parent.right {
        x.parent.right = y
    } else {
        x.parent.left = y
    }
    y.right = x
    x.parent = y
}

func (t *rbTree) insert(key int) {
    z := &rbNode{key: key, color: red}
    var parent *rbNode
    current := t.root

    for current != nil {
        parent = current
        if key < current.key {
            current = current.left
        } else if key > current.key {
            current = current.right
        } else {
            return
        }
    }

    z.parent = parent
    if parent == nil {
        t.root = z
    } else if key < parent.key {
        parent.left = z
    } else {
        parent.right = z
    }

    t.insertFixup(z)
}

func (t *rbTree) insertFixup(z *rbNode) {
    for z.parent != nil && z.parent.color == red {
        if z.parent == z.parent.parent.left {
            uncle := z.parent.parent.right
            if uncle != nil && uncle.color == red {
                z.parent.color = black
                uncle.color = black
                z.parent.parent.color = red
                z = z.parent.parent
            } else {
                if z == z.parent.right {
                    z = z.parent
                    t.rotateLeft(z)
                }
                z.parent.color = black
                z.parent.parent.color = red
                t.rotateRight(z.parent.parent)
            }
        } else {
            uncle := z.parent.parent.left
            if uncle != nil && uncle.color == red {
                z.parent.color = black
                uncle.color = black
                z.parent.parent.color = red
                z = z.parent.parent
            } else {
                if z == z.parent.left {
                    z = z.parent
                    t.rotateRight(z)
                }
                z.parent.color = black
                z.parent.parent.color = red
                t.rotateLeft(z.parent.parent)
            }
        }
    }
    if t.root != nil {
        t.root.color = black
    }
}

func main() {
    tree := &rbTree{}
    for _, key := range []int{10, 20, 30, 15, 25, 5, 1} {
        tree.insert(key)
    }
    fmt.Println(tree.root.key)
}
```

## 注意点

插入修复依赖父节点、叔节点和祖父节点的颜色。删除操作还需要处理替代节点和双黑情况，代码更长。生产环境通常使用成熟库，理解旋转和颜色约束有助于排查性能问题。
