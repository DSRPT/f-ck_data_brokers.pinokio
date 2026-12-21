# f*ck_data_brokers (Pinokio launcher)

[![Install with Pinokio](https://badges.pinokio.co/install.svg)](https://pinokio.co/resolve?url=https://github.com/DSRPT/f-ck_data_brokers.pinokio)

One-click [Pinokio](https://pinokio.co) launcher for [`f-ck_data_brokers`](https://databrokers.dev/), a free, open-source, dependency-free Python script that sends legal opt-out and deletion requests to data brokers on your behalf. The [source code](https://github.com/gary23w/f-ck_data_brokers) is available on GitHub.

## What this does

- **Install**: clones the upstream repository into `app/`. The tool has zero dependencies, so there is nothing else to install.
- **Start**: runs `python fuck_data_brokers.py` inside `app/` in an interactive terminal. The script shows a menu to set up your details, fetch the current list of 700+ registered data brokers, write and send deletion letters, read broker replies, and chase brokers that go quiet.
- **Update**: pulls the latest changes for both this launcher and the cloned `app/` repository.
- **Reset**: removes the cloned `app/` folder so the next Install starts clean.

All of your personal data stays on your own machine, in `~/.fuck_data_brokers` (or wherever the `FDB_HOME` environment variable points) — nothing is uploaded anywhere by this launcher or by the tool itself.

## How to use

1. Click **Install** once, to clone the tool.
2. Click **Start**. A terminal opens with the tool's menu.
3. Follow the menu: set up your name/email/jurisdiction, fetch the broker list, write letters, and send them (either through the generated `send.html` page, or by letting the tool send through your own mailbox).
4. Come back later and use the same **Start** terminal to paste broker replies, chase quiet brokers, or run `auto` to do a weekly batch in one command.

Every menu option is also a direct command inside the terminal, e.g. `python fuck_data_brokers.py --help`, `python fuck_data_brokers.py auto`, `python fuck_data_brokers.py list`.

## Programmatic access

This launcher runs a local interactive CLI tool, not a web server — there is no HTTP endpoint to call with `curl`, and no JavaScript client API. The upstream tool does offer two programmatic surfaces of its own, run the same way Start does (from inside `app/`):

**Python / shell** — call any subcommand non-interactively:

```bash
python fuck_data_brokers.py auto --send
python fuck_data_brokers.py list
```

**MCP server** — the tool can run as an MCP server for AI assistants that support MCP:

```json
{
  "mcpServers": {
    "fuck_data_brokers": {
      "command": "python",
      "args": ["/absolute/path/to/app/fuck_data_brokers.py", "mcp"]
    }
  }
}
```

See the [upstream README](https://github.com/gary23w/f-ck_data_brokers#readme) for the full list of commands and the MCP integration details.

## Policy

By using this tool you accept the upstream [policy](https://github.com/gary23w/f-ck_data_brokers/blob/main/policy.md): you send the letters and you are responsible for them. Neither the authors of the tool nor this launcher are responsible for how it is used.
