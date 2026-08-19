import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "深比较";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "deep_equal",
    description: "深比较两个 JSON 是否相等。",
    parameters: {"a":{"type":"json","required":true,"description":"值 A"},"b":{"type":"json","required":true,"description":"值 B"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: JSON.stringify(a.a) === JSON.stringify(a.b) }))(args),
  }));
}

export { apply, inject, name };
