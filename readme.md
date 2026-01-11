# LiveSketch

A real-time collaborative drawing and chat application built with Socket.io and Express.

## Demo

### Screenshots

![LiveSketch Interface](assets/livesketch.png)

## Features

- **Live Collaborative Canvas** - Draw together in real-time with other users
- **Live Chat** - Send and receive messages instantly
- **User Presence** - See who's online and track cursor positions
- **Connection Recovery** - Automatic reconnection handling

## Tech Stack

- **Backend**: Node.js, Express 5
- **Real-time Communication**: Socket.io
- **Frontend**: HTML, CSS, JavaScript

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd livesketch

# Install dependencies
npm install

# Start the development server
npm start
```

The server will start on `http://localhost:9000`

## Socket.io Events

### Client → Server

| Event          | Payload                         | Description          |
| -------------- | ------------------------------- | -------------------- |
| `user-message` | `string`                        | Send a chat message  |
| `user-coords`  | `{ x: number, y: number }`      | Send cursor position |
| `canvas-draw`  | `{ x: number, y: number, ... }` | Send drawing data    |

### Server → Client

| Event          | Payload                                     | Description                          |
| -------------- | ------------------------------------------- | ------------------------------------ |
| `message`      | `string`                                    | Receive a chat message               |
| `user-coords`  | `{ id: string, x: number, y: number }`      | Receive user cursor position         |
| `canvas-draw`  | `{ id: string, x: number, y: number, ... }` | Receive drawing data                 |
| `user-status`  | `string`                                    | User connect/disconnect notification |
| `member-count` | `number`                                    | Total connected users                |

## Project Structure

```
playground/
├── index.js          # Express + Socket.io server
├── package.json
├── readme.md
└── public/
    └── index.html    # Frontend client
```
