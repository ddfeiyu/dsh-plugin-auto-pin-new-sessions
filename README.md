# Auto-pin new conversations

Automatically pins each newly started conversation to the front of the pinned conversations in its workspace group (or the pinned list in the flat view).

## Usage

- **Install from the plugin index:** Open **Plugins**, enable the experimental **Custom plugin indexes** bundle, open **Discover → Add index source**, and enter `https://raw.githubusercontent.com/ddfeiyu/dsh-plugin-auto-pin-new-sessions/main/site/index.json`. Then search for **Auto-pin new conversations / 新对话自动置顶** and install it.
- **Install directly without an index:** Open **Plugins → Add plugin** and enter the Git repository URL `https://github.com/ddfeiyu/dsh-plugin-auto-pin-new-sessions`. For local use, select this package directory as the local plugin path instead.
- **Compatibility:** DeepSeek Harness Web `^0.4.0-rc.2`.
- Enable **Auto-pin new conversations** in Plugins. It applies as soon as it is on.
- When you start a new conversation (send its first prompt), the session is pinned automatically and leads the pinned rows of its workspace group (or the pinned list in the flat view). If that group is collapsed or not the first group, expand or find the group first; DSH pins within a group, not globally across groups.
- Manually unpinning a conversation is respected; it is not pinned again.
- Turning the plugin off stops automatic pinning. Conversations already pinned stay pinned and can be unpinned manually.

## Notes

- The plugin runs in the Web client and uses the existing pin capability; pin state is stored by the Host like a manual pin.
- Existing conversations are never pinned retroactively; only conversations that start while the plugin is enabled are pinned.
