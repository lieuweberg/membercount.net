<script setup>
import { VPButton } from "vitepress/theme";
</script>

# Getting Started

Member Count manages counters, which are locked voice channels that display server statistics, such as [members with a role](/docs/counters/roles), [forum posts](/docs/counters/threads), or even statistics from your [Minecraft](/docs/counters/minecraft) server.

<img class="dark" src="/img/hero-dark.webp" alt="Image showing 5 counter channels with a lock icon in a Discord server category channel, showing Members: 1732, Open tickets: 5, Online staff: 18, My Minecraft server: 11/50, Playing Destiny: 14">
<img class="light" src="/img/hero-light.webp" alt="Image showing 5 counter channels with a lock icon in a Discord server category channel, showing Members: 1732, Open tickets: 5, Online staff: 18, My Minecraft server: 11/50, Playing Destiny: 14">

This guide will help you get started with Member Count in your server. As of December 2026, Member Count has been completely reworked and can now be controlled through easy menus and buttons in Discord, in addition to having lots of new options for every counter. It is now also free to rename your counters.

## Adding to Discord

First, you will need to add Member Count to your Discord server. It does not require Administrator permissions, and instead only asks for the required permissions.

<VPButton href="https://discord.com/oauth2/authorize?client_id=432533456807919639&scope=bot&permissions=2150943768">Add to Discord</VPButton>

## Setup

Next, you can either run the setup command to get a short introduction to commands and counters, or just directly move forward to creating your own counters. In that case, skip this step. This guide series will also show you a few commands.

Run the following command:
```
/setup
```

## That's it!

It really is that simple. If you ran the setup command, you should now have a few counters according the preset you chose.

In the next guide, you will be shown how to [create your own](/docs/creating-counters) custom counters.
