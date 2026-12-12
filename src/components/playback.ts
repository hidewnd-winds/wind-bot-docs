// 消息延迟和完整对话的阅读时间共用一个计时器，离开视口时都能保留剩余时间。
const readingTime = 2500;

export function playback(reveal: (count: number) => void, advance: () => void) {
  let count = 0;
  let total = 0;
  let remaining = 0;
  let visible = false;
  let instant = false;
  let looping = true;
  let started = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function stop() {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    remaining = Math.max(0, remaining - (performance.now() - started));
  }

  function schedule() {
    if (!visible || !total || timer !== undefined) return;
    if (instant) {
      if (count < total) {
        count = total;
        remaining = readingTime;
        reveal(total);
      }
      return;
    }
    if (count === total && !looping) return;
    started = performance.now();
    timer = setTimeout(() => {
      timer = undefined;
      if (count === total) {
        advance();
        return;
      }
      reveal(++count);
      remaining = count === total ? readingTime : count === 1 ? 900 : 1050;
      schedule();
    }, remaining);
  }

  return {
    play(length: number, from = 0) {
      stop();
      count = from;
      total = length;
      remaining = from ? 480 : 300;
      reveal(count);
      schedule();
    },
    view(inView: boolean) {
      visible = inView;
      if (visible) schedule();
      else stop();
    },
    // 仅暂停自动换例，已发出的命令和手动选择的分支仍要收到回复。
    loop(enabled: boolean) {
      looping = enabled;
      if (count < total) return;
      if (enabled) schedule();
      else stop();
    },
    reduce(enabled: boolean) {
      instant = enabled;
      stop();
      schedule();
    },
    stop,
  };
}
