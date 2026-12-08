# Easy E-Invoice

Easy E-Invoice: one self-hosted app to ask any Malaysian merchant for your e-invoice (e-invois, MyInvois, LHDN). Scan the receipt's QR and the merchant's form is filled for you. Runs with Docker on your NAS, reached over Tailscale.

**[Read the guide, with pictures, and install it](https://oguessyky.github.io/easy-einvoice-public/)**

In Malaysia every merchant has its own way for a buyer to ask for an e-invoice: a web form, a QR
link, a portal. Easy E-Invoice is one app for all of them. Scan the QR on your receipt with your
phone, or paste its link on your PC. The app opens the merchant's own e-invoice page and fills it
from your details, kept once and sealed with your passphrase. You check what went in and press the
merchant's own Submit: the app never sends a request for you.

## Who it is for

Buyers in Malaysia -- a company, a sole proprietor, anyone who claims what they buy -- who ask
many merchants for an e-invoice under LHDN's e-invoicing (MyInvois, e-invois) and are tired of
typing the same tax number, ID, address and email into every merchant's form.

- **Merchants it knows** are filled at once. **A merchant it does not know** you teach once: tap
  a field, then the detail that goes there. Next time it fills itself.
- **A phone layout and a PC layout**, on any of your devices, each one paired with your server.
- **Checking back**: where the merchant allows it, the app reopens the receipt's link later to
  see whether the e-invoice has been issued.

## How you get it

Only as a Docker image, `ghcr.io/oguessyky/easy-einvoice-server`, for amd64 and arm64. It runs on
a NAS with a Docker app (UGREEN UGOS, Synology, QNAP, Unraid...) or any always-on box with Docker,
and is reached over your own Tailscale network -- never the internet. Nothing to build and nothing
to type on the NAS: you paste one file into its Docker app.

- [Install on a NAS](https://oguessyky.github.io/easy-einvoice-public/install/)
- [Updating and backing up](https://oguessyky.github.io/easy-einvoice-public/update/)
- [Troubleshooting](https://oguessyky.github.io/easy-einvoice-public/troubleshooting/)
- [Privacy and safety](https://oguessyky.github.io/easy-einvoice-public/privacy/)
- [Versions](https://oguessyky.github.io/easy-einvoice-public/versions/)

The file you paste is [docker-compose.yaml](docker-compose.yaml).

## The source code

The app's source code is not published. This repository holds the compose file, the landing
page and the notices; the app itself comes only as the image.

## Privacy, terms and licence

Your details and your requests stay on your own server: see [PRIVACY.md](PRIVACY.md). How the
project asks to be used is in [TERMS.md](TERMS.md). Easy E-Invoice is licensed under Apache-2.0
([LICENSE](LICENSE)); keep the [NOTICE](NOTICE) and its credit with anything you build on it.
