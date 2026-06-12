# AI Dev Tools

AI-powered developer toolkit built with Node.js, TypeScript, and OpenAI API.

## Features

- **Test Scenario Generator** — Generates Playwright test code from natural language descriptions
- **Log Analyzer** — Analyzes error logs and explains what went wrong, why, and how to fix it
- **Code Reviewer** — Analyzes code and provides feedback on quality, bugs, performance, and security vulnerabilities


## Tech Stack

- Node.js
- TypeScript
- OpenAI API (gpt-4o-mini)

## Setup

1. Clone the repo
   git clone https://github.com/KadirKaplan/ai-dev-tools.git

2. Install dependencies
   npm install

3. Create .env file
   OPENAI_API_KEY=your_api_key_here

4. Run
   npm run start

## Usage

### Test Scenario Generator
Provide a natural language description of what you want to test.
OpenAI will generate a ready-to-use Playwright test.

### Log Analyzer
Paste any error log.
OpenAI will explain the error, its cause, and how to fix it.