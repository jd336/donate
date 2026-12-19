# jd336 Donation Page

A reusable, dependency-free donation page shared by all `jd336` projects. It loads project information from URL parameters, so one deployment serves every repository under `https://github.com/jd336`.

## Supported payment methods

- WeChat Pay QR code
- Alipay QR code
- PayPal **regular Send Money / transfer** to a copyable email address

PayPal's `cmd=_donations` link is intentionally not used because PayPal Donate is not available to mainland-China recipient accounts. The PayPal card opens PayPal's normal Send / Transfer page and asks the supporter to enter the configured email address manually.

## URL parameters

Canonical page: `https://jd336.github.io/donate/`

| Parameter | Required | Description |
| --- | --- | --- |
| `project` | Optional | GitHub repository name under `jd336`, for example `JDEdit`. Also accepts `jd336/JDEdit` or the repository URL. When omitted, the page shows a generic page for all `jd336` open-source projects. |
| `repo` | Optional | Alias of `project`. |
| `back` | Optional | Absolute `http(s)` URL for the top-right back button. When omitted, it defaults to `https://github.com/jd336/<project>` (or `https://github.com/jd336` when no project is given). |
| `lang` | Optional | Force UI language: `zh-CN` or `en-US`. When omitted, the browser language is detected automatically. |

Examples:

```text
https://jd336.github.io/donate/?project=JDEdit
https://jd336.github.io/donate/?project=JDEdit&lang=en-US
https://jd336.github.io/donate/?project=JDEdit&back=https://github.com/jd336/JDEdit
https://jd336.github.io/donate/
```

The `project` value controls:

- Brand name and browser title
- Page heading, tagline, footer, and notice text
- Default back-button URL and label

The `back` value only overrides the back-button URL; the label still uses the selected project name.

## Configure

Edit `config.js`:

```js
window.DONATE_CONFIG = {
  githubUser: "jd336",
  defaultProject: "",
  paypalEmail: "pcmovie@msn.com",
  paypalTransferUrl: "https://www.paypal.com/myaccount/transfer/homepage",
  qr: {
    wechat: "assets/wechat-qr.jpg",
    alipay: "assets/alipay-qr.jpg"
  }
};
```

- `githubUser`: GitHub account used to build default project links.
- `defaultProject`: fallback project name when no `project` or `repo` parameter is supplied. Leave empty for the generic project index view.
- `paypalEmail`: displayed and copied on the PayPal card.
- `paypalTransferUrl`: page opened by the "Open PayPal to Send Money" button.
- `qr`: relative paths to the WeChat and Alipay QR images.

## Preview locally

Open `index.html` directly in a browser, or run a simple local server from this directory:

```powershell
python -m http.server 8080
```

Then visit:

```text
http://localhost:8080/?project=JDEdit
http://localhost:8080/?project=JDEdit&lang=en-US
http://localhost:8080/
```

## Publish

Publish the following files and folders to GitHub Pages (for example `jd336/donate`):

```text
.nojekyll
index.html
config.js
assets/wechat-qr.jpg
assets/alipay-qr.jpg
preview.png
README.md
```

No build step, npm package, server, or external CDN is required.