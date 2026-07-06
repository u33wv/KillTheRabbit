# KillTheRabbit v1

Minimal Node.js/Express smoke-test API.

## Setup

```sh
npm install
```

## Run

```sh
npm start
```

The server listens on port `3000` by default. Set `PORT` to override it.

## Endpoints

```sh
curl http://localhost:3000/health
```

Responds with:

```json
{ "ok": true }
```

```sh
curl http://localhost:3000/hello
```

Responds with:

```json
{ "message": "Hello from Coznt Cat" }
```
