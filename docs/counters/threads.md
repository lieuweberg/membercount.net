# Threads Counter

::: tip IN SHORT
This counter counts total open threads in your server, or in a specific (forum) channel.
:::

::: note :clock3: This counter updates instantly, at most once per 5 minutes.
:::

## Description
The threads counter counts total threads in your server. You can create one with `/counter create threads`.

You can add the *Channel* option to only count threads or forum posts in a specific channel or forum channel.

Forum posts can be further filtered to include only posts with a specific tag by adding the *Post tag* option, e.g. `Question` for a forum where posts can be marked as questions. This option is case insensitive, so `question` or `Question` will both work.

## Options
The threads counter has two options that allow you to count only part of the threads in your server.

### Channel
> Optional

The *Channel* option lets you only count threads in a specific channel, or forum posts in the selected forum channel.

### Post Tag
> Optional

Add this option to only count forum posts with a specific tag applied. This option is case insensitive, so `question` or `Question` will both work. However, the name must still match exactly otherwise.