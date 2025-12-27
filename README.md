# Currency2.0

A small client project for quick currency conversions in the browser.

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Files](#files)
- [Usage](#usage)
- [Development / Local Testing](#development--local-testing)
- [Extending the Project](#extending-the-project)
- [Troubleshooting](#troubleshooting)
- [License](#license)
- [Contact](#contact)

## Overview

Currency2.0 is a lightweight front-end app that performs currency conversions in the browser. It's implemented with plain HTML, CSS, and JavaScript so it can be opened locally or served from any static host.

## Features

- Simple, responsive UI for converting between currencies
- Single-file JavaScript logic (`script.js`) and styling (`style.css`)
- No build step or external dependencies required

## Files

- [index.html](index.html) — main HTML file and UI
- [script.js](script.js) — conversion logic and event handlers
- [style.css](style.css) — styles for the UI

## Usage

1. Open `index.html` in your browser (double-click or use a static server).
2. Enter amount and select currencies as provided by the UI.
3. Click the convert button — results will appear inline.

Notes:
- The conversion logic lives in `script.js`. If the app fetches rates from an API, see the code comments for the endpoint and API key location.

## Development / Local Testing

Recommended quick ways to serve the project locally:

- Using Python 3 (from the project root):

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

- Using VS Code Live Server extension: right-click `index.html` → "Open with Live Server".

When making changes to `script.js` or `style.css`, refresh the browser to see updates.


