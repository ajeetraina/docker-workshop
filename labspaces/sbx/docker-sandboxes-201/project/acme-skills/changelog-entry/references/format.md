# Acme changelog format

```markdown
## [Unreleased]

### Fixed
- Retry payment webhooks after a 502 from the gateway [ACME-412]
```

- One change per line, imperative mood ("Retry", not "Retried").
- End every line with the ticket ID in brackets: `[ACME-123]`.
- No internal refactors that users can't see.
