export type Scene = "group" | "personal";

// 命令链接会先发一条用户消息，回调按钮只追加机器人的响应。
export type Action =
  | { label: string; target: string; index: number; send: boolean }
  | { label: string; replies: Message[]; authorization?: true };

export interface Message {
  user?: boolean | "owner";
  heading?: string;
  text?: string;
  image?: string;
  imageFirst?: boolean;
  buttons?: Action[][];
  links?: Action[];
}

export interface Example {
  command: string;
  messages: Message[];
}

export interface Demo {
  id: string;
  summary: string;
  examples: Example[];
  // 回调面板与可复制命令分开，不能把翻页当作新命令暴露。
  panels?: Message[];
  parameters?: string;
  aliases?: string[];
  title?: string;
}

export type Library = Record<string, Record<string, Demo>>;

export function example(command: string, ...responses: (Message | string)[]): Example {
  return {
    command,
    messages: [
      { user: true, text: command },
      ...responses.map((response) => (typeof response === "string" ? { text: response } : response)),
    ],
  };
}

export function demo(id: string, summary: string, ...examples: Example[]): Demo {
  return { id, summary, examples };
}

export function button(label: string, target: string, index = 0): Action {
  return { label, target, index, send: false };
}

export function send(label: string, target: string, index = 0): Action {
  return { label, target, index, send: true };
}

export function answer(label: string, ...replies: Message[]): Action {
  return { label, replies };
}

export function picture(image: string, text?: string, buttons?: Action[][]): Message {
  return { image, text, buttons, imageFirst: true };
}

export function followUp(action: Action, demos: ReadonlyMap<string, Demo>): Message[] {
  if ("replies" in action) return action.replies;
  const target = demos.get(action.target);
  if (!action.send && target?.panels) {
    const panel = target.panels[action.index];
    if (!panel) throw new Error(`无效面板 ${action.target} / ${action.index}`);
    return [panel];
  }
  const next = target?.examples[action.index];
  if (!next) throw new Error(`无效的演示动作 ${action.target} / ${action.index}`);
  return next.messages.slice(action.send ? 0 : 1);
}
