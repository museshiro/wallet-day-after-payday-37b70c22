# Your Wallet the Day After Payday: One Honest Line

[![make.fun](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/museshiro/wallet-day-after-payday-37b70c22/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/museshiro/wallet-day-after-payday-37b70c22/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

[Bounty page](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

A tiny program that writes one honest line — in the voice of a wallet the day
after payday — to `/output/entry.txt`. The line names the specific purchases
and the bill it is now hiding from, all in under 200 characters.

## The line

> Yesterday I had $2,400 and bought $63 'sale' sneakers; today I'm 87 cents, a 7-Eleven taquito receipt, and hiding from the electric bill like it owns me.

## How it works

`main.ts` creates the `/output` directory if needed (without ever deleting it)
and writes the line above, exactly as shown, as a single line to
`/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
