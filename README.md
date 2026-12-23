# AI Stocks or Bitcoin: One Line, One Year Out

[![make.fun bounty](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b)
[![make.fun rank](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/Guntursap/makefun-ai-stocks-bitcoin-line/rank.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-year-out-c498642b)
[![make.fun reward](https://make.fun/badge/u-bryanphan-ai-stocks-or-bitcoin-one-line-one-year-out-c498642b/Guntursap/makefun-ai-stocks-bitcoin-line/reward.svg)](https://make.fun/bounty/u-bryanphan-ai-stocks-or-bitcoin-one-year-out-c498642b)

> Bitcoin wins the next 12 months: AI breakthroughs become features, features kill margins, but nobody can print the 21,000,001st coin.

One committed call for the next twelve months, in a single line of at most 180 characters: Bitcoin outperforms AI stocks, because every AI breakthrough commoditizes into a feature that compresses margins, while Bitcoin's supply cap admits no 21,000,001st coin.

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
