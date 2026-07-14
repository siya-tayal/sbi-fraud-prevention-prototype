# SBI Fraud Prevention Prototype

A functional, front-end-only prototype of an **SBI SafeGuard** anti-fraud
browser extension concept, presented as a mock Google Search experience.

> **This is a conceptual demo.** It is not affiliated with Google or the
> State Bank of India, does not call any real APIs, and does not process
> real payments. All merchant, dispute, and payment data is fabricated for
> demonstration purposes.

## What it does

- Replicates the Google Search home page, with a permanent disclaimer
  banner and a floating "SBI SafeGuard" extension icon in the corner.
- Searching **`www.littleboxindia.com`** shows a mock search result page,
  then (2s later) an animated "High Dispute Risk Alert" popup styled like
  a browser extension notification — dispute count, MCA registration
  status, and a missing-support-contact risk flag, with "Proceed with
  Caution" / "Report Merchant" actions.
- Searching **`www.ritukumar.com`** shows a mock result that opens a
  checkout page with UPI / QR / Bank transfer tabs. Entering payment
  details triggers a simulated "SBI SecureScan" that verifies the
  destination and unlocks the "Pay Now" button.

## Stack

React 19 + Vite + Tailwind CSS v4 + lucide-react icons.

## Run locally

```bash
npm install
npm run dev
```
