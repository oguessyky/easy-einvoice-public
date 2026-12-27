# Privacy

Easy E-Invoice runs on your own server -- your NAS or another box you keep on -- and nowhere
else. There is no account with the author and no cloud service of the project's.

## What the app keeps, and where

- **Your details** (name or company name, tax number, ID, address, email, phone): kept once, in
  the data folder on your own server, sealed with your passphrase. The server cannot read them
  until you unlock it.
- **Your requests**: the merchant, the receipt's link, its amount and date, the photo of the
  receipt if you took one, and what went into the merchant's form. Each request is deleted 30
  days after it was made.
- **Your devices**: each phone and PC you paired, by the name you gave it.
- **What you teach it**: which detail goes into which field of a merchant it did not know.

All of it is in the one data folder you chose when you set the server up. Back it up, and keep it
out of any folder that syncs to a cloud you did not choose: it holds tax numbers.

## What leaves your server

- **The merchant's page.** When you open a request, the server opens that merchant's own
  e-invoice page and fills it. Nothing is sent to the merchant without your word: you press the
  merchant's own Submit, and the app never does. Checking back later reopens the same link.
- **Tailscale.** Your devices reach the server over your own Tailscale network. Tailscale's
  coordination service knows your devices and their names; the traffic between them is encrypted
  end to end. See Tailscale's own privacy policy.
- **The camera, with live scan.** What the phone's camera sees is read on the phone. Only the one
  picture the QR was read from goes to your own server, and is kept with its request.
- **The server's name, if you turn on HTTPS.** Tailscale then gets a certificate for it, and the
  server's name on your tailnet goes into the public list of certificates, as every secure site's
  does. The server itself still cannot be opened from outside your tailnet.
- **Nothing else.** The app has no analytics, no telemetry and no update check, and never sends
  anything to the author.

## The image and this page

Pulling the image from GitHub's container registry, and reading this repository or its landing
page on GitHub Pages, is between you and GitHub, under GitHub's privacy statement. The landing
page sets no cookies and has no analytics of its own.

## Questions

Through the author's GitHub account: https://github.com/oguessyky
