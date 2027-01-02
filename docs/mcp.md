# Injection molding tools for MCP

## Run the local example

Extract the release source ZIP. Using Node.js 22+ from its root, run `npm run mcp:example`. This starts a child process, lists the tools, requests a production plan and exits. No key, HTTP service or extra dependencies are needed. From the installed JavaScript tarball, use `node node_modules/injection-molding-calculators/examples/mcp-client.mjs`.

## Connect a client

For clients with an mcpServers configuration, merge this entry with your existing entries. Replace the absolute path and, if necessary, the path to Node. On Windows, forward slashes work in JSON paths, for example C:/tools/molding/service/mcp.mjs.

```json
{
  "mcpServers": {
    "sujiao-mold": {
      "command": "node",
      "args": ["/absolute/path/to/service/mcp.mjs"]
    }
  }
}
```

Use the direct Node command to avoid launcher output. The server waits for newline-delimited JSON-RPC on stdin, replies on stdout and stops on EOF. A terminal waiting for input is normal. Maximum input is 64 KiB per message. It opens no network port, writes no project files and sends no telemetry. Your host or AI provider may still transmit prompts or results. Use non-confidential inputs unless your client is approved for them.

## Examples for engineering teams

- **US tooling buyer** — Run `convert_molding_units` with `{"pair":"in:mm","value":2}` to obtain 50.8 mm. Then run `calculate_shrinkage` with `{"mode":"cavity","x":50.8,"s":1}`. The illustrative 1% allowance gives a cavity dimension of about 51.313 mm. Check the grade and flow direction.
- **European production planner** — Use the [HTTP catalog](api.md) or the tool input schemas to check accepted fields. Convert pressure with `psi:MPa` only when the source is in psi. A machine setting is not a measurement of cavity pressure. Use one currency for a quote comparison. No exchange rate is inferred.
- **Contract manufacturer** — The included client uses `planExample` from service/catalog.mjs. For its illustrative order of 10,000 good parts, two cavities and 50 cm³ per part, check for 52 g, 15.90 s per shot, 562.33 kg of resin and two working days. Unit cost amortizes tooling over 100,000 parts. Cash includes the whole initial tool. Replace the entire set of assumptions before evaluating a project.

The 16 calculator tools share input definitions and engineering functions with the [REST explorer](api.md). Four [material tools](materials.md) look up a grade, estimate resin mass and shrinkage, shortlist cavity stock and cost a blank. The two remaining tools are `estimate_production_plan` and `convert_molding_units`. The plan links nine calculators. Check the result's valid flag, assumptions and stage limits. A tool input failure returns isError and field errors. Unknown tools return a JSON-RPC error. All [engineering reviews](review.json) remain pending. Ask for missing measurements and verify results before quoting or production.

The sample uses the 2025-11-25 initialization flow. The server also accepts per-request metadata for 2026-07-28 discovery and tools. See [stdio](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/stdio) and [tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools). This implementation serves local calculations only.

## 中文接入

解压源码包，在根目录用 Node.js 22 或更高版本运行 `npm run mcp:example`。示例会启动子进程、列出 22 个工具、试算一笔订单并自动退出。其中 4 个支持[材料查询、树脂估重、模具钢初选和毛坯计价](materials.md)。接入支持标准输入输出的客户端时，按上面的配置填写本机脚本绝对路径。无需启动 HTTP 服务，也无需向公网开放端口。

试算前核对实际净体积、投影面积、材料牌号、型腔压力和费用。示例按 1 万件订单、10 万件模具摊销量计算，因此单件摊销成本乘以订单量与首批现金支出不同。联动方案按美元计价，未提供汇率换算。独立工程复核尚未完成。客户端可能会将对话或结果发送给模型服务商，使用前请确认保密要求。
