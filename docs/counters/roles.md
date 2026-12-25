# Roles Counter

::: tip IN SHORT
This counter counts total roles in your server, or the amount of members that have a specific role.

You can add up to 3 roles to count members with in a single counter, and you can specify whether you want to require all or only one of the roles.

Adding the *Online status* option lets you count members in a role that are Online or Offline.
:::

::: note :clock3: This counter updates instantly, at most once per 5 minutes.
:::

## Description
The total amount of roles in your server. You can create one with `/counter create roles`.

Add the *Role* option to count the amount of members that have a specific role. You can add up to 3 roles. If you add multiple roles, you can set the *Multiple roles mode* option to choose whether a member should have any one of the roles (default) or all the roles.

If you add the *Role* option, you can also add the *Online status* option to further filter members to only being Online or Offline.

## Options
The roles counter has three options that allow you to filter members instead of counting total roles.

### Role
> Optional

Add this option to count members that have a specific role. You can select up to 3 roles. A member will be counted towards the total if they have any one of the roles by default. This can be changed with the *Multiple roles mode* option.

### Multiple Roles Mode
> Optional

If you configured more than one role in the *Role* option, you can use this option to select whether a member is counted only when they have all the roles (AND), or if they have any of the roles (OR).

By default, this option is set to any role (OR).

### Online Status
> Optional

::: warning Premium
The *Online status* option requires [Premium](/docs/premium).
:::

The *Online status* option lets you choose whether to count Online or Offline members. Online includes online, idle, and do not disturb modes. If this option is not specified, Online and Offline members will both be counted.