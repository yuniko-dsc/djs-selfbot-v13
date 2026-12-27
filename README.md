<div align="center">
  <br />
  <p>
    <a href="https://discord.js.org"><img src="https://discord.js.org/static/logo.svg" width="546" alt="discord.js" /></a>
  </p>
  <p>
    <a href="https://www.npmjs.com/package/djs-selfbot-v13"><img src="https://img.shields.io/npm/v/djs-selfbot-v13.svg?color=5865F2" alt="npm version" /></a>
    <a href="https://www.npmjs.com/package/djs-selfbot-v13"><img src="https://img.shields.io/npm/dt/djs-selfbot-v13.svg?color=5865F2" alt="npm downloads" /></a>
    <a href="https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-5865F2.svg" alt="GPL-3.0 license" /></a>
  </p>
</div>

<p align="center">
  <img src="https://raw.githubusercontent.com/yuniko-dsc/djs-selfbot-v13/main/docs/assets/hero.svg" width="100%" alt="djs-selfbot-v13: drive a Discord user account from Node.js" />
</p>

`djs-selfbot-v13` is a [Node.js](https://nodejs.org) module that lets a Discord **user account** interact with the Discord API v9. It is based on discord.js v13 and backports features from v14.

<p align="center">
  <img src="https://raw.githubusercontent.com/yuniko-dsc/djs-selfbot-v13/main/docs/assets/risk.svg" width="100%" alt="Your account can be banned. Selfbots break the Discord Terms of Service." />
</p>

> [!CAUTION]
> **Using a selfbot is risky: your account can be banned, permanently and without notice.**
> Automating a user account is forbidden by the [Discord Terms of Service](https://discord.com/terms). No feature of this module removes that risk. Use it at your own risk, never on an account you cannot afford to lose. The maintainers are not responsible for banned accounts.

## Where it comes from

<p align="center">
  <img src="https://raw.githubusercontent.com/yuniko-dsc/djs-selfbot-v13/main/docs/assets/lineage.svg" width="100%" alt="discord.js, then discord.js-selfbot-v13 by aiko-chan-ai, then djs-selfbot-v13" />
</p>

`djs-selfbot-v13` is a direct fork of [`discord.js-selfbot-v13`](https://github.com/aiko-chan-ai/discord.js-selfbot-v13).

**Without [aiko-chan-ai](https://github.com/aiko-chan-ai/), this module would not exist.** They created the original project and maintained it until it was archived. Thank you!

## Installation

Node.js 20.18 or newer is required.

```sh
npm install djs-selfbot-v13@latest
```

```js
const { Client } = require('djs-selfbot-v13');
const client = new Client();

client.on('ready', () => {
  console.log(`${client.user.username} is ready!`);
});

client.login('token');
```

> [!WARNING]
> A token gives full access to an account. Never share it, and never commit it.

## What this fork adds

<p align="center">
  <img src="https://raw.githubusercontent.com/yuniko-dsc/djs-selfbot-v13/main/docs/assets/backup.svg" width="100%" alt="Backups: save a server, restore it anywhere" />
</p>

### Built-in backup system

Save the roles, channels, permissions and messages of a server, then restore them in another one. Emojis and bans are skipped by default: pass `doNotBackup: []` to include them.

```js
const backup = await client.backups.cache.create('GUILD_ID', { maxMessagesPerChannel: 10 });

// Deletes the current content of the target server first
await client.backups.cache.load('TARGET_GUILD_ID', backup.id, { clearGuildBeforeRestore: true });
```

Backups are kept in memory: [this example](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/examples/Backup/CreateBackup.js) saves them to a file.

<p align="center">
  <img src="https://raw.githubusercontent.com/yuniko-dsc/djs-selfbot-v13/main/docs/assets/quests.svg" width="100%" alt="Quests: completed and claimed for you" />
</p>

### Built-in quest system

List the Discord quests of the account, complete them automatically and claim the rewards. Video, game, stream and activity quests are supported.

```js
await client.quests.get();
await client.quests.autoCompleteAll({ redeem: true });
```

<p align="center">
  <img src="https://raw.githubusercontent.com/yuniko-dsc/djs-selfbot-v13/main/docs/assets/login.svg" width="100%" alt="Login: one User-Agent on every connection" />
</p>

### Secure login with matching User-Agents

Choose the device Discord sees. The same User-Agent is sent over HTTP and the WebSocket, along with matching client properties.

```js
const client = new Client({
  device: 'chrome', // or firefox, safari, opera, desktop, android, ios, ps5, xbox, vr
  secure: true, // Fetch the latest Discord build before logging in
});
```

This keeps the client consistent. It does not make the account safe from bans.

## Documentation

| | |
|---|---|
| [Examples](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/examples) | Ready-to-run scripts |
| [Client options](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/docs/client-options.md) | `device`, `secure`, `restart` and build numbers (in French) |
| [Voice](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/docs/voice.md) | Voice channels, camera and Go Live (in French) |
| [All features](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/docs/features.md) | Every class, method and option added by this fork (in French) |
| [Changelog](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/CHANGELOG.md) | What changed in each version (in French) |

Found a bug? [Open an issue](https://github.com/002-sans/djs-selfbot-v13/issues). Have a question? [Start a discussion](https://github.com/002-sans/djs-selfbot-v13/discussions).

## Credits

- [aiko-chan-ai](https://github.com/aiko-chan-ai/), creator of [discord.js-selfbot-v13](https://github.com/aiko-chan-ai/discord.js-selfbot-v13)
- [discord.js](https://github.com/discordjs/discord.js), the library everything is built on

Released under the [GPL-3.0 license](https://github.com/yuniko-dsc/djs-selfbot-v13/blob/main/LICENSE). Not affiliated with Discord or discord.js.
