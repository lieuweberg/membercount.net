# Minecraft Counter

::: tip IN SHORT
This counter allows you to specify a Java or Bedrock Minecraft server by IP address, and retrieve the server status, the number of online players, maximum number of players, the server version, and the ping.

Using name formatting, you can make custom names such as

`Online players: 3/10` or `7 online (26.4.1)`.

The *Offline text* option can be used to show a custom message when the server is offline.
:::

::: note :clock3: This counter updates every 5 minutes.
:::

::: note :raising_hand: This counter supports more than one name format placeholder.
:::

## Description
The Minecraft counter retrieves server status, online players, maximum players, server version and ping. Compatible with any Java or Bedrock Minecraft server. You can create one with `/counter create minecraft`.

This counter supports the following name placeholders in the name format, which enables you to display exactly the data you want:
- `#1`: Online players currently on your server.
- `#2`: Maximum player capacity configured for the server.
- `#3`: Server version (e.g. 1.12.2).
- `#4`: Server ping latency from the EU region as seen by the bot, in milliseconds. Might not reflect player latency.

## Options
The Minecraft counter has three options that allow you to configure the Minecraft server connection, and one option for the *Offline text*.

### Server Type
> :exclamation: Required

The type of the Minecraft server. You can choose from Java (version 1.7+ only), Java (pre-1.7), and Bedrock.

### IP Address
> :exclamation: Required

The IP address or hostname of the server. You can use a direct IP or a domain name if there is one. You can specify a port number here too (for example, when you copy-paste the IP address from the game), but you can also use the *Port* option (such as when using IPv6 addresses). If you add the port here and it does not work, simply use the port option instead.

### Port
> Optional

The port number of the server. By default, this is 25565 for Java servers and 19132 for Bedrock servers. This option overrides added in the *IP Address* option if it is set.

### Offline Text
> Optional

When the server is offline, the text configured in this option will be shown instead of the name format. If this option is not set, the counter will not be updated at all, and instead remain and its current value.