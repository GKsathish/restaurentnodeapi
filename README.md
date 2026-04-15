# Node.js API Project

A simple Node.js REST API built with Express.js

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.example`:

   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your configuration

### Running the Server

**Development mode (with auto-reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

The server will run on `http://localhost:5000` by default.

### API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check status

## Project Structure

```
├── controllers/     - Request handlers
├── middleware/      - Custom middleware
├── models/          - Database models
├── routes/          - API routes
├── server.js        - Entry point
├── .env.example     - Environment variables template
├── package.json     - Dependencies
└── README.md        - This file
```

## Dependencies

- **express** - Web framework
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables management
- **nodemon** - Auto-reload during development

## Environment Variables

See `.env.example` for available variables.

## License

ISC
