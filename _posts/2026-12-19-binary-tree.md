---
layout: post
title: "二叉树：遍历、递归与迭代"
description: "介绍二叉树的前序、中序、后序遍历，以及递归和迭代实现，并给出 Go 代码。"
tags: [DataStructures, Algorithms, Go]
---

二叉树是常见的树结构，遍历顺序决定了访问节点的次序。前序、中序和后序分别对应根节点在子树中的位置。

## 遍历方式

- 前序：根、左、右；
- 中序：左、根、右；
- 后序：左、右、根。

递归实现直接对应定义；迭代实现需要用显式栈模拟调用栈。中序遍历在二叉搜索树上可以得到有序序列。

时间复杂度为 `O(n)`，空间复杂度为 `O(h)`，其中 `h` 是树的高度。极端情况下树退化为链表，空间复杂度为 `O(n)`。

## Go 代码

```go
package main

import "fmt"

type TreeNode struct {
    Val   int
    Left  *TreeNode
    Right *TreeNode
}

func preorder(root *TreeNode) []int {
    if root == nil {
        return nil
    }
    result := []int{root.Val}
    result = append(result, preorder(root.Left)...)
    result = append(result, preorder(root.Right)...)
    return result
}

func inorder(root *TreeNode) []int {
    if root == nil {
        return nil
    }
    result := inorder(root.Left)
    result = append(result, root.Val)
    result = append(result, inorder(root.Right)...)
    return result
}

func postorder(root *TreeNode) []int {
    if root == nil {
        return nil
    }
    result := postorder(root.Left)
    result = append(result, postorder(root.Right)...)
    result = append(result, root.Val)
    return result
}

func main() {
    root := &TreeNode{
        Val:   2,
        Left:  &TreeNode{Val: 1},
        Right: &TreeNode{Val: 3},
    }
    fmt.Println(preorder(root), inorder(root), postorder(root))
}
```

## 注意点

递归实现要注意栈深度；迭代实现要维护节点和访问状态。删除或修改树结构时，要保证父子指针一致，并及时释放不再使用的节点。
