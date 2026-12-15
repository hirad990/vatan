# Vatan Messaging

**A Vatan-branded, unofficial Telegram client for web and desktop.**

Vatan is a community-maintained fork of [Ajaxy/telegram-tt](https://github.com/Ajaxy/telegram-tt), the Telegram Web A client. It keeps the upstream project's TypeScript, Teact, GramJS and MTProto foundations while introducing the Vatan product identity.

> **Service model:** Vatan currently connects to Telegram's network and uses existing Telegram accounts. It does not operate an independent messaging network, account system or message server. Vatan is not affiliated with, endorsed by, or an official product of Telegram.

## Features inherited from the upstream client

- Telegram messaging powered by MTProto through GramJS.
- Web Workers, WebAssembly, multi-level caching and progressive interfaces.
- PWA installation, service workers and modern browser APIs.
- Voice recording, media streaming, cryptography and rich media experiences.
- A desktop wrapper built with Tauri.

## Local development

Requirements: Node.js 24.15 or 26, and npm 12.

```sh
cp .env.example .env
npm ci
```

Create Telegram API credentials at [my.telegram.org](https://my.telegram.org), then set `TELEGRAM_API_ID` and `TELEGRAM_API_HASH` in `.env`.

The example `BASE_URL` is for local development. Before making a production web build, set it to the public origin where Vatan will be hosted.

```sh
npm run dev
```

The Vatan icon master is `public/vatan-icon.svg`. The development and production build hooks regenerate browser, PWA and Tauri raster icons from that one vector source.

## Production builds

Set `APP_NAME=Vatan`, `APP_TITLE=Vatan`, the Telegram API credentials and your production `BASE_URL` before running:

```sh
npm run build:production
```

For the Tauri desktop package, configure the GitHub Actions repository variable `BASE_URL` to the hosted Vatan web app. Desktop packages load that hosted client.

## Upstream and licensing

Vatan is derived from [Ajaxy/telegram-tt](https://github.com/Ajaxy/telegram-tt). The upstream project and its contributors retain their respective copyrights; this repository preserves the upstream license and third-party notices. Vatan is distributed under **GPL-3.0-or-later**. See [LICENSE](LICENSE).

The project includes dependencies and assets under their own licenses. Important upstream dependencies include:

- [GramJS](https://github.com/gram-js/gramjs) ([MIT](https://github.com/gram-js/gramjs/blob/master/LICENSE)).
- [fflate](https://github.com/101arrowz/fflate) ([MIT](https://github.com/101arrowz/fflate/blob/master/LICENSE)).
- [cryptography](https://github.com/spalt08/cryptography) ([Apache-2.0](https://github.com/spalt08/cryptography/blob/master/LICENSE)).
- [emoji-data](https://github.com/iamcal/emoji-data) ([MIT](https://github.com/iamcal/emoji-data/blob/master/LICENSE)).
- [twemoji-parser](https://github.com/jdecked/twemoji-parser) ([MIT](https://github.com/jdecked/twemoji-parser/blob/master/LICENSE.md)).
- [tlottie](https://github.com/dkaraush/tlottie) ([MIT](https://github.com/dkaraush/tlottie/)).
- [tinyasr](https://github.com/dkaraush/tinyasr) ([GPL-3.0-or-later](https://github.com/dkaraush/tinyasr/blob/main/LICENSE)).
- [opus-recorder](https://github.com/chris-rudmin/opus-recorder) ([various licenses](https://github.com/chris-rudmin/opus-recorder/blob/master/LICENSE.md)).
- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) ([MIT](https://github.com/kozakdenys/qr-code-styling/blob/master/LICENSE)).
- [music-metadata](https://github.com/Borewit/music-metadata) ([MIT](https://github.com/Borewit/music-metadata/blob/master/LICENSE.txt)).
- [Tiptap](https://github.com/ueberdosis/tiptap) ([MIT](https://github.com/ueberdosis/tiptap/blob/main/LICENSE.md)).
- [marked](https://github.com/markedjs/marked) ([MIT](https://github.com/markedjs/marked/blob/master/LICENSE.md)).
- [lowlight](https://github.com/wooorm/lowlight) ([MIT](https://github.com/wooorm/lowlight/blob/main/license)).
- [idb-keyval](https://github.com/jakearchibald/idb-keyval) ([Apache-2.0](https://github.com/jakearchibald/idb-keyval/blob/main/LICENCE)).
- [fastText](https://github.com/facebookresearch/fastText) ([MIT](https://github.com/facebookresearch/fastText/blob/main/LICENSE)); its language-identification model is [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Bug reports and suggestions

Report Vatan-specific issues through [GitHub Issues](https://github.com/hirad990/vatan/issues). For issues with Telegram's service itself, use [Telegram's official support resources](https://telegram.org/support).
