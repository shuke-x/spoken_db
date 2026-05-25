# Backend Scripts

## Import Audio Pack

The audio-pack importer is safe to run more than once. It updates existing rows by
stable fields:

- listening: `title`
- speaking: `question`
- vocabulary: `word`

Audio URLs are stored as relative server paths such as `/uploads/audio/lst-001.mp3`.
Do not store local absolute paths in the database. When moving the database to a
server, migrate/copy the backend `uploads/audio` directory as well.

```bash
# Local default source: /Users/shuke/Downloads/audio-pack
pnpm run audio-pack:import

# Server or custom path
AUDIO_PACK_DIR=/app/audio-pack pnpm run audio-pack:import
pnpm run audio-pack:import -- --source=/app/audio-pack

# Data only, if uploads/audio is already present on the server
pnpm run audio-pack:import -- --source=/app/audio-pack --skip-audio-copy

# Import only one type
pnpm run audio-pack:import -- --source=/app/audio-pack --only=listening
pnpm run audio-pack:import -- --source=/app/audio-pack --only=speaking
pnpm run audio-pack:import -- --source=/app/audio-pack --only=vocabulary
```

For production, run this against the same `.env`/database configuration used by
the backend service. If the app is deployed with Docker Compose, keep
`./uploads:/app/uploads` mounted so audio files survive container rebuilds.
