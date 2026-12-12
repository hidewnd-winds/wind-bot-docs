import test from "node:test";
import assert from "node:assert/strict";
import { playback } from "../src/components/playback.ts";

test("进入视口后 300ms 发言、1200ms 回复，完整对话保留 2.5 秒再换例", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const events: number[] = [];
  const player = playback(
    (n) => events.push(n),
    () => player.play(2),
  );
  player.play(2);
  t.mock.timers.tick(10000);
  assert.deepEqual(events, [0]);
  player.view(true);
  t.mock.timers.tick(299);
  assert.deepEqual(events, [0]);
  t.mock.timers.tick(1);
  assert.deepEqual(events, [0, 1]);
  t.mock.timers.tick(899);
  assert.equal(events.length, 2);
  t.mock.timers.tick(1);
  t.mock.timers.tick(2499);
  assert.deepEqual(events, [0, 1, 2]);
  t.mock.timers.tick(1);
  t.mock.timers.tick(300);
  t.mock.timers.tick(900);
  assert.deepEqual(events, [0, 1, 2, 0, 1, 2]);
  player.stop();
});

test("滑走暂停，回来继续剩余时长，手动重播会取消旧的换例倒计时", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 0 });
  t.mock.method(performance, "now", () => Date.now());
  const events: number[] = [];
  const player = playback(
    (n) => events.push(n),
    () => assert.fail("旧示例仍在轮播"),
  );
  player.play(4);
  player.view(true);
  t.mock.timers.tick(300);
  t.mock.timers.tick(500);
  player.view(false);
  t.mock.timers.tick(10000);
  assert.deepEqual(events, [0, 1]);
  player.view(true);
  t.mock.timers.tick(399);
  assert.equal(events.length, 2);
  t.mock.timers.tick(1);
  assert.deepEqual(events, [0, 1, 2]);
  player.play(2);
  t.mock.timers.tick(300);
  t.mock.timers.tick(900);
  t.mock.timers.tick(2200);
  player.play(2);
  t.mock.timers.tick(300);
  assert.deepEqual(events, [0, 1, 2, 0, 1, 2, 0, 1]);
  player.stop();
});

test("多条消息播完才开始计时，离屏与展开菜单可叠加且恢复时只换例一次", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 0 });
  t.mock.method(performance, "now", () => Date.now());
  const events: number[] = [];
  let cycles = 0;
  const player = playback(
    (n) => events.push(n),
    () => cycles++,
  );
  player.play(3);
  player.view(true);
  for (const ms of [300, 900, 1050, 1000]) t.mock.timers.tick(ms);
  assert.deepEqual(events, [0, 1, 2, 3]);
  player.view(false);
  t.mock.timers.tick(9000);
  player.loop(false);
  player.view(true);
  t.mock.timers.tick(7000);
  player.loop(true);
  player.view(true);
  t.mock.timers.tick(1499);
  assert.equal(cycles, 0);
  t.mock.timers.tick(1);
  assert.equal(cycles, 1);
});

test("不同模块独立播放，停止后不再触发，减少动态效果直接显示且不轮播", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const a: number[] = [],
    b: number[] = [];
  const first = playback(
    (n) => a.push(n),
    () => assert.fail("已卸载的模块仍在轮播"),
  );
  let cycles = 0;
  const second = playback(
    (n) => b.push(n),
    () => cycles++,
  );
  first.view(true);
  second.view(true);
  first.play(2);
  second.play(3);
  t.mock.timers.tick(300);
  first.play(2);
  second.reduce(true);
  first.stop();
  t.mock.timers.tick(10000);
  assert.deepEqual(a, [0, 1, 0]);
  assert.deepEqual(b, [0, 1, 3]);
  second.play(4, 3);
  assert.equal(b.at(-1), 4);
  t.mock.timers.tick(10000);
  assert.equal(cycles, 0);
  second.reduce(false);
  t.mock.timers.tick(2500);
  assert.equal(cycles, 1);
});

test("重新选择互动按钮后，等新分支的回复显示满 2.5 秒再自动轮播", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: 0 });
  t.mock.method(performance, "now", () => Date.now());
  const events: number[] = [];
  let cycles = 0;
  const player = playback(
    (n) => events.push(n),
    () => cycles++,
  );
  player.view(true);
  player.play(4, 2);
  t.mock.timers.tick(480);
  player.play(3, 2);
  t.mock.timers.tick(280);
  player.view(false);
  t.mock.timers.tick(3000);
  assert.deepEqual(events, [2, 3, 2]);
  player.view(true);
  t.mock.timers.tick(200);
  t.mock.timers.tick(2499);
  assert.deepEqual(events, [2, 3, 2, 3]);
  assert.equal(cycles, 0);
  t.mock.timers.tick(1);
  assert.equal(cycles, 1);
});
