# WITCH — teman belajar ajaibmu

WITCH is a responsive Indonesian-language learning prototype for junior high students in grades 7–9. It includes a daily quiz and streak, an 11-subject library, a demo tutor and summarizer, monthly quizzes, a points shop, a profile, and a QR code that points to the currently open website.

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static web server. No build step or package installation is needed.

## Publish with GitHub Pages

The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the static site from the default branch. After the first successful deployment, the site URL will be:

`https://kaniiokk209-eng.github.io/witch-learning-hub/`

The QR button in the profile encodes the current site URL. It uses a third-party QR image service; it does not include user profile data.

## Prototype limitations

- Profiles and progress are stored in the browser's `localStorage`, not a shared online database. Different browsers/devices do not sync.
- Tutor replies and lesson summaries are local demonstrations, not AI-generated or verified curriculum content. The YouTube link field does not fetch video captions.
- A production deployment needs a secured backend, authentication, reviewed curriculum content, and an AI provider integration. Do not put secret API keys in this static site.
- The reward uses original WITCH characters; it does not reproduce third-party character artwork.
