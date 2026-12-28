# devpulse-cli

A zero-dependency Node.js CLI for quick developer environment diagnostics, `.env` vs `.env.example` validation, and system health checks.

## Commands

```bash
# Run system & runtime diagnostics
node ./bin/devpulse.mjs doctor

# Validate .env against .env.example in the current directory
node ./bin/devpulse.mjs env-check

# Show help
node ./bin/devpulse.mjs --help
```

## Run Tests

```bash
npm test
```

## License

MIT
