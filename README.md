# Florr Krillion Quiz Arena

Build a full-stack web game called "Florr Krillion" inspired by florr.io and Krillion, using React, Tailwind CSS, and Lovable Cloud / Supabase for persistent storage (so daily quizzes, community quizzes, themes, and leaderboards sync across all users).

Visual Aesthetic & Theme System

• Default Theme ("Default"): Styled like the florr.io Garden biome—vibrant garden green background (#1EA761 with subtle grid lines), crisp white/off-white rounded cards, thick dark borders, and bold outlined arcade typography (Ubuntu or Fredoka font).
• Florr.io Rarity Color Palette: Use authentic florr.io rarity colors across badges, buttons, and feedback banners:
	• Common: #7EEF6D (Light Green)
	• Unusual: #FFE65D (Yellow)
	• Rare: #4D52E3 (Blue)
	• Epic: #861FDE (Purple)
	• Legendary: #DE1F1F (Red)
	• Mythic: #1FDBDE (Cyan)
	• Ultra: #FF2B75 (Hot Pink)
	• Super: #2BFFA3 (Mint/Teal)
	• Eternal: #D1D5DB (Light Grey)
• Custom Background Themes: When a player selects a custom theme from the "Theme" tab, its uploaded image covers the full-screen background (background-size: cover; background-position: center; background-attachment: fixed) behind translucent/crisp UI cards. Save the user's selected theme in localStorage.

Top Navigation Bar & Access Permissions

• Public Main Top Tabs (No Login or Password Required): Every player who visits the site immediately sees and can freely access all 5 main tabs at the top of the page:
	1. Daily (Public)
	2. Create (Public)
	3. Browse (Public)
	4. Theme (Public)
	5. Leaderboard (Public)
• Top-Left Small "mod" Button (Password-Protected): Separate from the 5 public tabs, place a subtle, small button in the top-left corner labeled "mod". Clicking it opens a password modal. Entering the password 7744 (verified securely via a backend edge function/RPC rather than hardcoded in plaintext in the client bundle) unlocks and navigates to the Mod Dashboard. Only the Mod Dashboard is password-restricted; all 5 main tabs remain open to everyone.

1. "Daily" Tab (Public Official Daily Game)

• Displays the currently active official Daily Krillion (or a countdown timer to the next release if none is currently live).
• Gameplay Loop (7 Questions):
	• Shows one question at a time (Question 1 of 7) with a 40-second countdown timer and a text input box.
	• Answer Checking: Match player input case-insensitively (trimmed of extra spaces) against all answers saved under the 9 rarities for that question.
		• If invalid: Show feedback saying "Not an answer choice!" and let the player keep guessing while the 40-second timer is still running.
		• If valid: Stop the timer for that question, reveal the rarity badge of their answer and the points earned, lock the input, and show a "Next" button to advance to the next question.
		• If 40 seconds expire without a correct answer: Award 0 points, show "Time's up!", and automatically move on to the next question.
	• Point Values per Rarity:
		• Common = 5 pts
		• Unusual = 15 pts
		• Rare = 30 pts
		• Epic = 50 pts
		• Legendary = 75 pts
		• Mythic = 100 pts
		• Ultra = 125 pts
		• Super = 150 pts
		• Eternal = 200 pts
• Completion & Score Submission: After Question 7, display the player's total score and per-question breakdown, and let them enter a display name (or use a saved username) to submit their score to the Daily Leaderboard. Prevent the same browser/user from submitting multiple daily scores for the same daily edition.

2. "Create" Tab (Public Community Krillion Builder)

• Open to all players to build and publish an unofficial community Krillion without needing any mod password.
• Builder Form:
	• Title input and Author Name input.
	• 7 Question Sections (Question 1 through Question 7).
	• Inside each question section, list all 9 rarities in order: Common, Unusual, Rare, Epic, Legendary, Mythic, Ultra, Super, Eternal (each styled with its rarity color).
	• Under each rarity, show a text input box for an accepted answer, plus a "+" button next to the last box so creators can add multiple valid answers per rarity (and a remove x button on extra boxes).
• Edit Support: Provide an "Edit" button on user-created Krillions (matched via a creator token saved in localStorage) so creators can update their questions/answers later.

3. "Browse" Tab (Public Community Directory)

• Lists all published unofficial community Krillions with title, author, creation date, and play count.
• Clicking one lets any player play through that community Krillion using the exact same 7-question, 40-second timer, and rarity-scoring mechanics as the Daily mode (without affecting the official Daily Leaderboard).

4. "Theme" Tab (Public Theme Selector)

• Shows a visual grid of available themes starting with "Default" (the florr.io garden green theme), followed by all mod-published custom themes (showing thumbnail preview and theme name).
• Clicking a theme immediately applies it as the page background.

5. "Leaderboard" Tab (Public Daily Rankings)

• Displays the ranked leaderboard for the current active Daily Krillion (rank, player name, total score out of 1,400 max, and timestamp).
• Automatically resets/clears when a new Daily Krillion replaces the old one.

6. Password-Protected "Mod" Page (Password: 7744)

• Only accessible after entering 7744 from the top-left "mod" button, with a button to return to the public tabs anytime.
• Contains two sub-tabs at the top:
	1. "Official" Tab:
		• Uses the exact same 7-question + 9-rarity multi-answer builder (with + buttons to add multiple answers per rarity and an Edit option for scheduled/active dailies).
		• Includes a Release Date & Time picker that defaults to 00:00 UTC of the next day.
		• Auto-Replace Rule: Once a newly created Daily Krillion reaches its scheduled release time (or is published immediately), the previous Daily Krillion and its leaderboard entries are automatically deleted from the database so only the newest official Daily exists.
	2. "Themes" Tab:
		• Mods can upload an image (stored in a public cloud storage bucket), enter a Theme Name, and click Publish (plus an option to delete themes).
		• Published themes immediately appear in the public "Theme" tab for all players to select.

Initial Seed Data

• Pre-populate the database with one sample active Daily Krillion (7 florr.io questions with sample answers across the 9 rarities) and one sample Community Krillion so the app is immediately playable right after generation

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://florr-krillion-quiz-arena.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/cffbc405-66d6-4ebd-8491-28881ea49a86).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
