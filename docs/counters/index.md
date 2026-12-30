# Counters

::: tip Guide
This is a general page about counters. Go to specific counter pages for more information, or read the [Creating Counters](/docs/creating-counters) guide.
:::

Member Count manages counters, which are locked voice channels that display server statistics, such as [members with a role](/docs/counters/roles), [forum posts](/docs/counters/threads), or even statistics from your [Minecraft](/docs/counters/minecraft) server.

<img class="dark" src="/img/hero-dark.webp" alt="Image showing 5 counter channels with a lock icon in a Discord server category channel, showing Members: 1732, Open tickets: 5, Online staff: 18, My Minecraft server: 11/50, Playing Destiny: 14">
<img class="light" src="/img/hero-light.webp" alt="Image showing 5 counter channels with a lock icon in a Discord server category channel, showing Members: 1732, Open tickets: 5, Online staff: 18, My Minecraft server: 11/50, Playing Destiny: 14">

As of December 2026, Member Count has been completely reworked and can now be controlled through easy menus and buttons in Discord, in addition to having lots of new options for every counter.

## Counter List
Below is a list of all the counters and a short description.

- [**Bots**](/docs/counters/bots): Bot members in your server.
- [**Channels**](/docs/counters/channels): Total channels in your server. Does not count categories as channels.
- [**Member Status**](/docs/counters/member-status): Premium | Total online or offline members in your server, or people playing a game.
- [**Members**](/docs/counters/members): Total members in your server (humans and bots).
- [**Minecraft**](/docs/counters/minecraft): Minecraft server status, online players, version or ping. Or all in one counter!
- [**Roles**](/docs/counters/roles): Total roles in your server. Add role options to count members that have a role.
- [**Threads**](/docs/counters/threads): Total open threads in your server, or in a specific (forum) channel.
- [**Users**](/docs/counters/users): Human members in your server.

## Counter Info

### Counter Limit
You can create 10 counters of any type in your server, and 50 with [Premium](/docs/premium). The 10 counter limit should be sufficient for most users. You can create multiple counters of the same type, so you could even create 6 bot counters should that be something you want.

### Changing Counter Names
Changing counter names is free with Member Count, and can be done easily through [counter edit](/docs/commands/counter#edit) command, or directly with the [counter name](/docs/commands/counter#name) command.

### Text Channel Counters
Counters can be switched to be text channels via [counter edit](/docs/commands/counter#edit). You can switch them back just as easily. Note that text channels do not support spaces or uppercase characters. That means you have more flexibility with the name of a counter when it is using a voice channel. Also, a text channel counter will display an empty channel for all users, whereas non-administrator users cannot interact with voice channel counters in any way.

### Editing Options
Editing counter options is super simple with [counter edit](/docs/commands/counter#edit).

### Updates
Most counters Member Count manages update instantly, based on signals from Discord such as a member joining your server, a role being assigned, a channel being deleted, etc. There is a limit of one update per counter per 5 minutes. However, for most counters and most servers, this means updates are effectively instant as updates would not be frequent enough to hit the limit. Counters that need to wait to be updated will be updated as soon as the limit is over.

The update frequency of a counter is shown on its page.
