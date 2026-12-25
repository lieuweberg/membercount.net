# Member Status Counter

::: tip IN SHORT
This counter counts total online or offline members in your server, or people playing a game.

There is an option to filter by channel type, and an option to only count channels in a specific category.
:::

::: note :clock3: This counter updates instantly, at most once per 5 minutes.
:::

::: warning Premium
This counter requires [Premium](/docs/premium).
:::

## Description
The total amount of online or offline members in your server. You can create one with `/counter create member-status`.

Add the *Game name* option to count members who are playing a specific game, e.g. `Spotify`, `Marathon`, or `Risk of Rain 2`. This option is case insensitive, so `spotify` or `Spotify` will both work. A member is counted if the game they are playing *contains* the option. To match the game *exactly*, so `Risk of Rain` and `Risk of Rain 2` can be counted separately, add a ! to the beginning of the game name, e.g. `!Risk of Rain` (still case insensitive).

The *Online status* option is ignored if the *Game name* option exists.

You can count online members with a specific role using the [Roles counter](/docs/counters/roles)'s *Online status* option.

## Options
The member status counter has two options that allow you to filter user statuses.

### Online Status
> Optional

The *Online status* option lets you choose whether to count Online or Offline members. Online includes online, idle, and do not disturb modes. If this option is not specified, Online will be used as the default. If the *Game name* option is given, this option is ignored.

### Game Name
> Optional

Add this option to count Online members who are playing a game (one of the activities detected by Discord contains the game name).

This option is case insensitive, so `spotify` or `Spotify` will both work.

This option considers a game a match if the status contains the game name. You can make the game name match exactly by adding an exclamation mark `!` in front of it, like `!destiny`. This would not match `destiny 2`.