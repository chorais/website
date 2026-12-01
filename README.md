# website
The Chorais main website

## Local Chorais testing

Requires Node.js 18+, npm and Python 3. From this repository:

```sh
# Install declared dependencies once.
npm --prefix chorais ci --ignore-scripts

# Regenerate Markdown, build HTML and run validation/tests.
./scripts/generate-chorais.sh

# Serve the generated HTML.
./scripts/serve-chorais.sh
```

Open **http://127.0.0.1:8000/**. Stop the server with **Ctrl+C**.
Choose another port with `./scripts/serve-chorais.sh 8001`.
For remote VS Code workspaces, forward that port through the Ports panel.

Both helpers also work from other working directories when invoked by their
full path. After content/tooling changes, rerun the generation helper and refresh
the browser; the server does not regenerate or watch files automatically.

See the [Chorais site instructions](chorais/README.md) for individual npm
commands, source/evidence boundaries and publication limitations. These helpers
serve a local Draft/Pre-RC candidate; they do not publish or approve it.
