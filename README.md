# Your Wallet's One-Line Yelp Review of Your Spending


[![make.fun](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/Tienne0809/azazex-wallet-yelp-entry/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/Tienne0809/azazex-wallet-yelp-entry/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A single line of comedy: a tired wallet leaves a one-star Yelp-style review
of the person who keeps emptying it.

`main.ts` (Node, standard library only, deterministic, no network) writes the
line plus a trailing newline to `/output/entry.txt`, falling back to
`./output/entry.txt` when `/output` is not writable. The line is 172
characters, within the 199-character cap.

## Run

```sh
node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
