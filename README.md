# zimdriving.com – Driving Theory Quiz (Zimbabwe)

A **plain HTML/CSS/JavaScript** web application for practicing **Zimbabwe driving theory tests**, including image-based traffic scenarios and automatic scoring.
Designed to be lightweight, mobile-friendly, and compatible with **GitHub Pages**.

---

## Tech Stack

* HTML5
* CSS3
* Vanilla JavaScript (no frameworks)
* GitHub Pages (deployment)

---

## Features

* Multiple-choice quiz engine
* Image-based questions (traffic diagrams, road signs)
* Randomised question selection (25 / 50 / all)
* Score calculation at quiz completion
* Mobile-first layout
* No backend (static site)

---

## Project Structure

```
/
├── index.html
├── css/style.css
├── js/app.js        # quiz logic + question bank
├── images/          # diagrams and road signs
└── README.md
```

---

## How It Works

* Questions are defined in `js/app.js` as JavaScript objects
* Each question may include:

  * text
  * image path (relative)
  * answer options with a single `correct: true`
* Quiz state is handled in-memory (no persistence)

---

## Running Locally

Recommended:

```bash
python -m http.server 8000
```

Open:

```
http://localhost:8000
```

---

## Deployment (GitHub Pages)

* Uses **relative paths only**
* Works under `/REPO-NAME/`
* Enable via: **Settings → Pages → Deploy from branch**

---

## Disclaimer

For **learning and practice only**.
Not affiliated with VID or any official authority.

---

## Contributions

Focus areas:

* Question accuracy (Zimbabwe Highway Code)
* Diagram correctness
* Mobile usability
* Adding explanations to answers
