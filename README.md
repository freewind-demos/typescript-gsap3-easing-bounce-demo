# GSAP 3 缓动函数演示

## 简介

本 Demo 演示 GSAP 3 中的三种特殊缓动函数：Bounce（弹跳）、Back（退拉）、Elastic（弹性）。这些缓动函数能创建更自然、更具活力的动画效果。

## 快速开始

### 环境要求

- Node.js 18+
- 浏览器支持 ES Module

### 运行

```bash
# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 启动服务
npm start
```

然后打开 http://localhost:8080 查看演示。

## 概念讲解

### Bounce 缓动

Bounce 缓动模拟真实世界的弹跳效果，元素运动到目标点时会反复弹跳并逐渐停止。

```typescript
// back.out: 开始时退拉，结束时弹跳 overshoot
gsap.to(element, {
  x: 200,
  duration: 1,
  ease: 'back.out(1.7)'
});

// elastic.out: 弹性效果，从原点弹出
gsap.to(element, {
  x: 200,
  duration: 1.2,
  ease: 'elastic.out(1)'
});

// bounce.out: 纯弹跳效果
gsap.to(element, {
  x: 200,
  duration: 1,
  ease: 'bounce.out'
});
```

### Back 缓动

Back 缓动会让元素运动时超过目标位置，然后回调到正确位置，产生一种"冲过头"的效果。

```typescript
// back.out: 开始时反向运动（退），然后前进超过目标值
gsap.to(element, {
  x: 200,
  rotation: 45,
  duration: 1,
  ease: 'back.out(1.7)'
});

// back.inOut: 开头结尾都有退拉效果
gsap.to(element, {
  x: 200,
  rotation: 45,
  duration: 1,
  ease: 'back.inOut(1.7)'
});

// back.in: 开始时退拉
gsap.to(element, {
  x: 200,
  rotation: 45,
  duration: 1,
  ease: 'back.in(1.7)'
});
```

### Elastic 缓动

Elastic 缓动模拟弹簧的弹性效果，元素会在目标位置来回振荡并逐渐停止。

```typescript
// elastic.out: 从原点开始，有弹性衰减
gsap.to(element, {
  x: 200,
  scale: 1.2,
  duration: 1.5,
  ease: 'elastic.out(1)'
});

// elastic.inOut: 两头都有弹性
gsap.to(element, {
  x: 200,
  scale: 1.2,
  duration: 1.5,
  ease: 'elastic.inOut(1)'
});

// elastic.in: 结束时弹性
gsap.to(element, {
  x: 200,
  scale: 1.2,
  duration: 1.5,
  ease: 'elastic.in(1)'
});
```

## 完整示例

### TypeScript 代码

```typescript
import { gsap } from 'gsap';

// 获取元素
const box = document.getElementById('box')!;

// 使用 back.out 缓动
gsap.to(box, {
  x: 200,           // 向右移动200px
  duration: 1,      // 动画持续1秒
  ease: 'back.out(1.7)'  // 使用 back.out 缓动，参数1.7表示overshoot程度
});

// 点击按钮重新播放
document.getElementById('playBtn')!.addEventListener('click', () => {
  gsap.set(box, { x: 0 });  // 重置位置
  gsap.to(box, { x: 200, duration: 1, ease: 'back.out(1.7)' });
});
```

## 缓动函数参数说明

GSAP 的缓动函数支持参数调节效果强度：

- `back.out(overshoot)`: overshoot 越大，超调越多，默认 1.7
- `elastic.out(amplitude)`: amplitude 控制弹性幅度，默认 1
- `bounce.out`: 无参数，纯弹跳效果

## 完整讲解

### GSAP 缓动函数核心概念

GSAP 的缓动函数决定了动画随时间变化的速率。普通动画是匀速的，而缓动函数让动画有了加速度，产生更自然的效果。

### 三种特殊缓动的区别

**Bounce（弹跳）**：元素到达目标位置后会上下弹跳几次，类似球落地后的反应。适合做成功反馈、欢呼效果。

**Back（退拉）**：元素会先往反方向移动一小段，然后再冲向目标并超过它，最后才停在正确位置。像助跑跳远一样，先退后再冲刺。适合做弹出菜单、强调效果。

**Elastic（弹性）**：类似弹簧效果，元素会在目标位置来回振荡逐渐停止。弹性比 Bounce 更细腻，振荡次数更多。适合做 UI 交互反馈。

### 实战建议

1. `back.out` 最常用：它既有活力又不夸张，适合大多数 UI 动画
2. `elastic.out` 适合交互反馈：按钮点击、拖拽释放等场景
3. `bounce.out` 适合游戏感强的场景：如得分、升级等
4. 参数别调太大：overshoot 超过 3 可能会显得过于夸张
