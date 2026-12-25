# Counter Command

::: tip IN SHORT
The command that does everything. Use the important subcommands `/counter create` and `/counter edit` to create and edit counters through easy-to-use menus.
:::

## Description
The counter command is the main command for using Member Count. Create new [counters](/docs/counters/) with `/counter create` and edit existing counters with `/counter edit`.

The `/counter edit` command has various buttons in its menu, as seen below.

You are not required to give any options to the edit command, it will give you a selectable list of all the counters in your server. If you do use an option, such as selecting the counter channel, it will directly open the menu for that counter alongside the list of all counters.

<img class="dark" src="/img/home-2-dark.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">
<img class="light" src="/img/home-2-light.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">

The [Counter Options](/docs/counter-options) guide explains this menu and what everything means in detail.

The `/counter list` command will list all counters in your server.

The `/counter available` command will list all available counters with a short description. You can also view this list on the [counters](/docs/counters/#counter-list) page.

The `/counter name` command lets you rename counters without using the edit menus. This might be a bit faster, but it is much easier to use the `/counter edit` command instead.

## Usage
Create new counters:
```
/counter create
```
Edit existing counters:
```
/counter edit
```
List all counters in your server:
```
/counter list
```
Show a short list of all available counters:
```
/counter available
```
Rename a counter without using the edit command:
```
/counter name name: new name # counter_channel:
```