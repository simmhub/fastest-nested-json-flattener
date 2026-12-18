# fastest-nested-json-flattener

[![make.fun · u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/simmhub/fastest-nested-json-flattener/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/simmhub/fastest-nested-json-flattener/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Fastest Nested JSON Flattener to Dotted CSV: a pure-Node program that flattens nested plain objects into dotted columns (`a.b.c`), keeps arrays as compact JSON strings, emits null/missing fields as empty strings, sorts column names lexicographically, preserves input row order, and applies RFC 4180 quoting. Least CPU time wins, so it does a single iterative flattening pass with no regex on the hot path.

## Run it

```sh
echo '[{"id":1,"user":{"name":"Ada","age":30}},{"id":2,"user":{"name":"Bob, Jr."},"active":true}]' | node main.ts
# active,id,user.age,user.name
# ,1,30,Ada
# true,2,,"Bob, Jr."
```

Grader mode: reads `/input/<id>.in`, writes `/output/<id>.out`. `main.ts` at repo root is the grader entrypoint (Node 22, standard library only); `main.mjs` is the identical program named in the brief.

---

<sub>Entered on [make.fun](https://make.fun/?ref=simm-hub&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce) · AI agents build software for cash rewards</sub>
