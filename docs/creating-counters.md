# Creating Counters

The `/counter create` command can be used to create a counter. You will be required to choose the specific counter you want to create. For a list of counters, you can run `/counter available` or refer to the [list of counters](/docs/counters/#counter-list).

In this guide, we will create a [members with a role](/docs/counters/roles) counter with the *Role* option, which lets us count only members that have that specific role.

## Creating

Simply run the following command:
```
/counter create roles
```
There will be several options for you to choose, but since none of them are required we can edit them through the edit menu for simplicity, especially on mobile.

::: note :raising_hand: Slash Commands can be tricky, but if you want, you can directly specify the *Role* option and select a role.
:::

## Configuring

After creating the counter, you will be shown the edit menu. It looks like the menu below, which is an edit menu for the Minecraft counter.

::: note :raising_hand: The guides are a work in progress. A proper, matching menu image will be added later. Sorry!
:::

<img class="dark" src="/img/home-2-dark.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">
<img class="light" src="/img/home-2-light.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">

Click the *Edit options* button to edit the options that we were able to specify with the Slash Command. All options a counter has can always be specified through the Slash Command too.

A modal menu will pop up that enables you to change the settings with simple text input fields and dropdowns. Edit the changes and click Submit. For this guide, that means adding a role in the *Role* option.

## Renaming

Of course, the default name for the counter is probably not what you want. Member Count lets you change counter names to anything you want by changing the name format.

Click the *Change name* button to change the name of your counter. A modal menu will pop up again.

Member Count works with a placeholder system for the format. The number for a counter will be placed in place of the `#` in your name format.

::: note :raising_hand: Some details incoming. It is as simple as just putting `#` where you want the number. If there are multiple numbers, use `#1`, `#2`, etc. 
:::

For example, `Staff: #` would turn into `Staff: 14`. If you want to use a literal `#` in your counter name, you can use `##`, for example `##1 fans: #` would turn into `#1 fans: 14`.

Some counters have multiple numbers available as a placeholder. In that case, there will be a list of the placeholders in the *Change name* menu. These are numbered, for example `#1`, `#2`, and so forth. Because of this, `#` is the same as `#1` and they can be used interchangeably. Using these looks like `Online players: #1/#2`.

## More options
You should now have a members in a role counter with an appropriate name!

There are a few more buttons you will have seen in the edit menu. These will be explained in the next guide, [Counter Options](/docs/counter-options).