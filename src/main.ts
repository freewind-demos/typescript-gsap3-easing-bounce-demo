import { gsap } from 'gsap';

// 获取所有需要动画的元素
const bounce1 = document.getElementById('bounce1')!;
const bounce2 = document.getElementById('bounce2')!;
const bounce3 = document.getElementById('bounce3')!;

const back1 = document.getElementById('back1')!;
const back2 = document.getElementById('back2')!;
const back3 = document.getElementById('back3')!;

const elastic1 = document.getElementById('elastic1')!;
const elastic2 = document.getElementById('elastic2')!;
const elastic3 = document.getElementById('elastic3')!;

const playBtn = document.getElementById('playBtn')!;

// 重置元素到初始状态
function resetBoxes(): void {
  const allBoxes = [bounce1, bounce2, bounce3, back1, back2, back3, elastic1, elastic2, elastic3];
  gsap.set(allBoxes, { x: 0, scale: 1, rotation: 0 });
}

// 定义所有动画
function playAnimations(): void {
  resetBoxes();

  // Bounce 缓动 - 弹跳效果
  // back.out: 开始时退拉，结束时弹跳 overshoot
  gsap.to(bounce1, {
    x: 200,
    duration: 1,
    ease: 'back.out(1.7)'
  });

  // elastic.out: 弹性效果，从原点弹出
  gsap.to(bounce2, {
    x: 200,
    duration: 1.2,
    ease: 'elastic.out(1)'
  });

  // bounce.out: 纯弹跳效果
  gsap.to(bounce3, {
    x: 200,
    duration: 1,
    ease: 'bounce.out'
  });

  // Back 缓动 - 退拉效果
  // back.out: 开始时反向运动（退），然后前进超过目标值
  gsap.to(back1, {
    x: 200,
    rotation: 45,
    duration: 1,
    ease: 'back.out(1.7)'
  });

  // back.inOut: 开头结尾都有退拉效果
  gsap.to(back2, {
    x: 200,
    rotation: 45,
    duration: 1,
    ease: 'back.inOut(1.7)'
  });

  // back.in: 开始时退拉
  gsap.to(back3, {
    x: 200,
    rotation: 45,
    duration: 1,
    ease: 'back.in(1.7)'
  });

  // Elastic 缓动 - 弹性效果
  // elastic.out: 从原点开始，有弹性衰减
  gsap.to(elastic1, {
    x: 200,
    scale: 1.2,
    duration: 1.5,
    ease: 'elastic.out(1)'
  });

  // elastic.inOut: 两头都有弹性
  gsap.to(elastic2, {
    x: 200,
    scale: 1.2,
    duration: 1.5,
    ease: 'elastic.inOut(1)'
  });

  // elastic.in: 结束时弹性
  gsap.to(elastic3, {
    x: 200,
    scale: 1.2,
    duration: 1.5,
    ease: 'elastic.in(1)'
  });
}

// 绑定按钮事件
playBtn.addEventListener('click', playAnimations);

// 页面加载时自动播放
playAnimations();
