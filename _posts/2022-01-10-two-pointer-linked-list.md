---
layout: post
title: "双指针与链表：区间收缩与环检测"
description: "介绍双指针在有序数组和链表中的应用，包括区间收缩和快慢指针环检测，并给出 Go 代码。"
tags: [Algorithms, DataStructures, Go]
---

双指针适合处理有序数据和链表结构。两个指针可以从两端向中间移动，也可以用不同速度遍历链表。

## 有序数组

在升序数组中查找两个数之和，可以使用左右指针。和小于目标值时左指针右移，和大于目标值时右指针左移。每次移动都会排除一部分区间。

时间复杂度为 `O(n)`，空间复杂度为 `O(1)`。数组需要有序；如果数组无序，可以先排序，或使用哈希表。

## 链表环检测

快慢指针可以判断链表是否存在环。慢指针每次移动一步，快指针每次移动两步；如果存在环，两个指针最终会相遇。

时间复杂度为 `O(n)`，空间复杂度为 `O(1)`。找到相遇点后，可以用一个指针从头节点和相遇点同时移动，定位环的入口。

## Go 代码

```go
package main

import "fmt"

type ListNode struct {
    Val  int
    Next *ListNode
}

func twoSumSorted(nums []int, target int) (int, int, bool) {
    left, right := 0, len(nums)-1
    for left < right {
        sum := nums[left] + nums[right]
        if sum == target {
            return left, right, true
        }
        if sum < target {
            left++
        } else {
            right--
        }
    }
    return -1, -1, false
}

func hasCycle(head *ListNode) bool {
    slow, fast := head, head
    for fast != nil && fast.Next != nil {
        slow = slow.Next
        fast = fast.Next.Next
        if slow == fast {
            return true
        }
    }
    return false
}

func main() {
    fmt.Println(twoSumSorted([]int{1, 2, 4, 7, 11}, 9))
}
```

## 注意点

双指针依赖数据的有序性或结构特性。链表操作要检查空指针和尾节点；环检测要确认快指针的移动条件，避免越界。
