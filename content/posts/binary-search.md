---
title: "二分查找：怎样找到第一个不小于目标值的位置"
date: 2026-12-25
description: "从一个含重复元素的数组出发，推导左闭右开区间的更新规则。"
categories: ["学习笔记"]
tags: ["算法", "Python"]
draft: false
---

在有序数组 `[1, 3, 3, 3, 8]` 中查找 3，如果一遇到相等的值就返回，第一次就会得到下标 2。但要把一个新的 3 插到所有 3 前面，正确的下标是 1。

## 先确定边界的含义

让 `lo` 左侧的元素都小于目标值，让 `hi` 开始及其右侧的元素都大于或等于目标值。剩下需要检查的区间是 $[lo, hi)$。

![查找 3 时，第一轮把右边界从 5 移到 2](/images/binary-search.svg)

中点的值等于 3，说明它可能就是答案。把 `hi` 移到中点，就可以继续检查左边有没有更早的 3。如果中点的值小于 3，则可以连同中点一起排除。

## Python 实现

```python
def lower_bound(a, target):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo
```

每一轮至少排除一半的候选元素。对于长度为 $n$ 的数组，最坏情况下的比较次数满足

$$
C(n) \leq \lceil \log_2(n+1) \rceil
$$

## 用边界样例检查

```python
a = [1, 3, 3, 3, 8]
assert lower_bound(a, 3) == 1
assert lower_bound(a, 4) == 4
assert lower_bound(a, 9) == len(a)
assert lower_bound([], 3) == 0
```

返回值可能等于数组长度。要判断目标值是否存在，先检查下标是否越界，再读取元素。


`i = lower_bound(a, target)` 之后，可以用 `i < len(a) and a[i] == target` 判断。Python 的短路求值会在下标越界时跳过右侧的比较。
