# Social Media API: real-time layer

The [Social Media API](https://github.com/yossefali55555555-droid/Social-Media) with authenticated Socket.IO connections, built with TypeScript, Express, MongoDB and Redis.

## What it adds

- Socket.IO running on the same HTTP server as the REST API
- JWT authentication for every socket connection
- Each user's open sockets tracked in Redis, so one account can be connected from several tabs or devices
- A chat model for direct and group conversations
- `GET /users/friends` to list a user's friends

**Status:** in progress. Connections and socket tracking work; sending and storing chat messages is the next step.

## Connecting a client

```js
import { io } from "socket.io-client"

const socket = io("http://localhost:3000", {
    auth: { authorization: `Bearer ${accessToken}` }
})

socket.on("connect", () => console.log("connected", socket.id))
socket.on("connect_error", (error) => console.log(error.message))
```

A connection with a missing, invalid or expired token is rejected with `connect_error`.

## Getting started

You need Node.js, MongoDB and Redis.

1. Install the packages: `npm install`
2. Create `config/dev.env`:

```env
PORT=3000
mongo_uri=
redis_uri=
access=
refresh=
client_id=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
```

`access` and `refresh` are the JWT secrets, and `client_id` is the Google OAuth client ID.

3. Compile and run:

```bash
npx -p typescript tsc
npm run start:dev
```

The REST endpoints are documented in the [Social Media API](https://github.com/yossefali55555555-droid/Social-Media) README.
