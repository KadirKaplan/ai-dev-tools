# AI Dev Tools

AI-powered developer toolkit built with Node.js, TypeScript, and OpenAI API.

## Features

- **Test Scenario Generator** — Generates Playwright test code from natural language descriptions
- **Log Analyzer** — Analyzes error logs and explains what went wrong, why, and how to fix it
- **Code Reviewer** — Analyzes code and provides feedback on quality, bugs, performance, and security vulnerabilities

## Tech Stack

- Node.js
- TypeScript
- Express.js
- OpenAI API (gpt-4o-mini)

## Setup

1. Clone the repo
   git clone https://github.com/KadirKaplan/ai-dev-tools.git

2. Install dependencies
   npm install

3. Create .env file
   OPENAI_API_KEY=your_api_key_here

4. Run as CLI
   npm run start

5. Run as API Server
   npm run server

## API Endpoints

### POST /generate-test
Generates Playwright test code from a natural language description.

Request:
{
  "description": "Login page: enter email and password, click login button"
}

### POST /analyze-log
Analyzes error logs and explains the issue.

Request:
{
  "log": "TypeError: Cannot read properties of undefined..."
}

### POST /review-code
Reviews code and provides feedback on quality, bugs, performance, and security.

Request:
{
  "code": "async function getUser(id) { ... }"
}