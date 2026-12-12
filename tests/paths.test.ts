import assert from "node:assert/strict";
import test from "node:test";
import { docsPath, legacyPath } from "../src/router/paths.ts";

test("群聊使用根路径，个人文档所有入口保留 /private", () => {
  assert.equal(docsPath("group"), "/");
  assert.equal(docsPath("personal"), "/private");
  for (const suffix of ["/start", "/faq", "/command/daily"]) {
    assert.equal(docsPath("group", suffix), suffix);
    assert.equal(docsPath("personal", suffix), "/private" + suffix);
  }
});

test("旧分享地址回到原来的命令与场景，不透传无关内容", () => {
  assert.equal(legacyPath("#/group"), "/");
  assert.equal(legacyPath("#/personal"), "/private");
  assert.equal(legacyPath("#/group/command/sheet-template"), "/command/sheet-template");
  assert.equal(legacyPath("#/personal/command/companion"), "/private/command/companion");
  assert.equal(legacyPath("#/personal/start"), "/private/start");
  assert.equal(legacyPath("#/personal//other"), undefined);
  assert.equal(legacyPath("#/group?token=demo"), undefined);
});
