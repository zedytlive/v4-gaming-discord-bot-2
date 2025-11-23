# V4 Gaming Discord Bot

A Discord bot built with discord.js v14 that provides interactive information embeds with buttons.

## Features

- `/info` slash command that displays an embed with three interactive buttons
- **📜 Rules** - Shows server rules in a private message
- **👑 About Owner** - Displays information about the server owner
- **🎭 Role Info** - Explains the server role hierarchy

## Setup Instructions

### 1. Environment Variables

Update the following environment variables in the Replit Secrets tab:

- `BOT_TOKEN` - Your Discord bot token (already set)
- `CLIENT_ID` - Your Discord application's Client ID
- `GUILD_ID` - Your Discord server ID (for testing)
- `IMAGE_URL` - URL for the embed image

### 2. Deploy Slash Commands

Before running the bot for the first time, deploy the slash commands:

```bash
node deploy-commands.js
```

This registers the `/info` command with your Discord server.

### 3. Start the Bot

Run the bot:

```bash
node index.js
```

Or use the Replit "Run" button.

## Files

- `index.js` - Main bot file with event handlers and button interactions
- `deploy-commands.js` - Script to register slash commands with Discord
- `.env` - Environment variables (managed by Replit Secrets)

## Usage

1. In your Discord server, type `/info`
2. The bot will display an embed with three buttons
3. Click any button to receive detailed information privately

## Requirements

- Node.js 18+
- discord.js v14
- A Discord bot token and application
