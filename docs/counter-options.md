<script setup>
import { VPButton } from "vitepress/theme";
</script>

# Counter Options

This guide gives an overview of the buttons and information shown in the edit menu of a counter. It resumes from the previous guide, where an edit menu is already open.

You can always open a new edit menu with `/counter edit`! You do not have to give the command any options. In that case it will show a select menu where you can select the counter you want to edit.

For reference, the edit menu is shown again here.

<img class="dark" src="/img/home-2-dark.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">
<img class="light" src="/img/home-2-light.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">

### Counter ID
Some commands ask for a counter channel or ID. If you already have the ID, it may be easier to paste that in than selecting the channel. Otherwise, if you have an issue it will be easier to track it down in the Support Server if you are able to provide the ID. It is not the same as the channel ID.

You usually don't need it, so don't worry about it!

### Name Format
This is the name format that is used by the counter. Any placeholders, like `#`, `#1`, etc., will be replaced by their number. A double `##` is replaced by a literal `#`.

### Update Scheduled
This field shows whether an update is scheduled or not. If so, it will say when with a relative time (such as in 5 minutes). If not, the counter is likely 'instant' and will update immediately when necessary. Every counter is rechecked every so often, which is called the 'force update'. This is mostly for correcting the counter after the bot restarted. If an update is not scheduled, it will say when the force update will happen.

### Options
The options section lists all options that are configured on the counter and their value, and also shows which options are not set ('Unset options').

### Edit Options
On the right side, the *Edit options* button opens a modal menu that will allow you to edit all the counter's options easily. It has text input fields and dropdowns that make it simple to use. Just click Submit afterward when you're done changing options.

### Change Name
The *Change name* option lets you change the counter name format. If a counter has multiple placeholders, the modal menu that pops up will list them all for you. Click Submit and the counter will be updated. This may take a few minutes if the counter needs to wait to update. Counters can only update once every 5 minutes.

### Switch to Text/Voice Channel
Clicking this button will remove the voice channel and change the counter to a text channel, or reverse. See [this page](/docs/counters/#text-channel-counters) for more information.

### Disable/Enable
If you want to remove a counter temporarily without losing the options and format configuration, you can click Disable. This removes the counter channel but keeps the data. You can then click Enable to recreate the channel again. If a counter continuously fails to update, it will also be disabled automatically.

### Delete
Delete the counter and its data.

### :arrows_counterclockwise: (Refresh)
Click this button to refresh the current edit menu. It will notably refresh the Update Scheduled field again.

## Explore further
That's the end of the guides. The rest of the documentation has lots more information. For example, check out the [counters](/docs/counters/) page for more about counters and a list of all the available counters.

<div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2.375rem">
    <VPButton href="https://discord.com/oauth2/authorize?client_id=432533456807919639&scope=bot&permissions=2150943768">Add to Discord</VPButton>
    <VPButton href="https://discord.gg/dWMgWWw" theme="alt">Support Server</VPButton>
</div>