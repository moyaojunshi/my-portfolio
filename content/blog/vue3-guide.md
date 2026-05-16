# Vue 3 组合式 API 入门指南

Vue 3 带来了全新的**组合式 API**，让我们能够更好地组织和复用代码逻辑。

## 为什么使用组合式 API？

- **更好的逻辑复用** - 通过组合函数（Composables）复用代码
- **更灵活的代码组织** - 相关逻辑可以放在一起
- **更好的类型推导** - 对 TypeScript 更友好

## 核心概念

### 1. setup 函数

```javascript
import { ref, reactive } from 'vue'

export default {
  setup() {
    const count = ref(0)
    const state = reactive({ name: 'Vue 3' })
    
    function increment() {
      count.value++
    }
    
    return { count, state, increment }
  }
}
```

### 2. ref vs reactive

| ref | reactive |
|-----|----------|
| 用于基本类型 | 用于对象 |
| 需要 .value 访问 | 直接访问属性 |
| 可以包装对象 | 响应式对象 |

## 生命周期钩子

```javascript
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件已挂载')
})

onUnmounted(() => {
  console.log('组件已卸载')
})
```

> 💡 组合式 API 是 Vue 3 的推荐写法，但选项式 API 仍然完全支持！
