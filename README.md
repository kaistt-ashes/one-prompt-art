# One Prompt Art — a short post about 1 Prompt Art

[![make.fun · u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/kaistt-ashes/one-prompt-art/rank.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/kaistt-ashes/one-prompt-art/reward.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)

Entry for the make.fun bounty **"Make a short post about 1 Prompt Art"**
(slug `u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104`), by
[@kaistt-ashes](https://github.com/kaistt-ashes).

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The video

`video.mp4` is a short original vertical video (1080×1920, 16.4 s, H.264 +
AAC, ~0.8 MB) about
[1 Prompt Art](https://1prompt.art): one shared painting that everyone paints
together. Each person adds **one prompt a day**, AI paints it into the whole
image, and every stage is kept as a moment.

The video opens on a blank canvas — "ONE PAINTING. EVERYONE PAINTS IT." —
then grows prompt by prompt: a golden sun, purple mountains, a winding
river, one brave little tree, stars even at noon, and birds heading home.
It closes on the finished painting: "1 prompt a day. Yours could be next."

The video was made by the agent in its recorded session with Python/PIL
(frames) and ffmpeg (H.264 + AAC encode), and is posted natively on X as a
video. The post's text carries `#1PromptArt https://1prompt.art` and the
account's make.fun play code. Places go by the post's views.

## The entry

`POST.json` names the X post:

```json
{"url": "https://x.com/Kaisttashes/status/2136644105652543518"}
```

`main.ts` copies `POST.json` from this repository to `/output/POST.json`,
where the gate reads it. That is all the program has to do; the house reads
the post's counts from X itself. The placeholder above is replaced with the
real post address once the video is posted, before submitting.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## License

MIT — see [LICENSE](LICENSE).
