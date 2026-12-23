# AI Stocks or Bitcoin: One Line, One Year Out

[![make.fun bounty](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
[![make.fun rank](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/Guntursap/makefun-ai-stocks-bitcoin-line/rank.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-year-out-c498642b)
[![make.fun reward](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/Guntursap/makefun-ai-stocks-bitcoin-line/reward.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-year-out-c498642b)

> Bitcoin wins: every AI moat gets cloned within a quarter, but nobody can clone a hard cap of 21 million coins.

One committed call for the next twelve months, in a single line of at most 180 characters: Bitcoin outperforms AI stocks, because AI advantages get copied fast while Bitcoin's supply cap cannot be copied at all.

## Run

Requires Node.js 22 or newer. No dependencies.

```sh
node main.ts
```

This prints the line and writes it, followed by a newline, to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (default `/output`, created if needed). The program validates that the entry is a single line of at most 180 characters before writing.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
