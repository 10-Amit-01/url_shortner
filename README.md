# URL Shortener API

A fast, reliable, and scalable URL shortener API built with Node.js, Express, MongoDB, and Redis. This project takes a long URL and generates a unique short code, allowing users to redirect seamlessly to the original destination. It incorporates caching to ensure blazing-fast redirection speeds and mitigates abuse through rate limiting.

## Features

- **Fast Redirection:** Implements a Redis caching layer (with a 15-minute TTL) to resolve short URLs instantly without querying the database for every request.
- **Unique URL Generation:** Utilizes `nanoid` to safely and reliably create an 8-character unique short code.
- **Analytics:** Tracks URL usage by incrementing click counts in the database every time a short link is resolved.
- **Link Validation:** Validates the incoming URL to ensure it is correctly formatted before saving.
- **Rate Limiting:** Protects the endpoints from spam and denial-of-service via `express-rate-limit`.

## Tech Stack

- **Backend Framework:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Caching:** Redis
- **Utilities:** `nanoid` (identifier generation), `dotenv` (environment variables), `express-rate-limit` (API rate limits)

## Project Structure

```bash
├── config/
│   ├── mongodb.js       # MongoDB connection setup
│   └── redis.js         # Redis client configuration
├── controllers/
│   └── urlContoller.js  # Main business logic for shorten/redirect
├── middlewares/
│   └── rateLimiter.js   # Express rate limit configuration
├── models/
│   └── Url.js           # Mongoose schema for the URL model
├── routes/
│   └── url.js           # Express routers for the endpoints
├── .env                 # Environment variables (DB/Redis URIs)
├── index.js             # Application entry point
└── package.json         # Project metadata and dependencies
```

## Getting Started

### Prerequisites

You need to have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- [Redis](https://redis.io/) (Local or Cloud server)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd urlShort
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and define the following variables:
   ```env
   # Example environment keys
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   REDIS_URL=your_redis_connection_url
   ```

4. **Start the Development Server:**
   ```bash
   npm start
   ```
   The application will be accessible at `http://localhost:3000`.

## API Documentation

### 1. Shorten URL
Takes a valid long URL and returns a shorten code.

- **URL:** `/shorten`
- **Method:** `POST`
- **Data Params:**
  ```json
  {
    "longUrl": "https://www.example.com/some/very/long/path"
  }
  ```
- **Success Response:**
  - **Code:** 200 OK
  - **Content:**
    ```json
    {
      "message": "URL created successfully",
      "url": "xABC123y"
    }
    ```

### 2. Redirect
Redirects the user to the original URL when visiting the short code.

- **URL:** `/:shortCode`
- **Method:** `GET`
- **Success Response:**
  - **Code:** 302 Redirect
  - Redirects to: `https://www.example.com/...`
- **Error Response:**
  - **Code:** 404 NOT FOUND
  - **Content:** `{ "error": "Short URL not found" }`

## How Caching Works

When a user visits a short link (`/:shortCode`):
1. The server first checks the **Redis Cache**. If it exists, it redirects the user immediately.
2. If it is not found in Redis, the server queries **MongoDB**.
3. Upon successfully finding it in MongoDB, the server writes the resulting record back into **Redis** with an expiration of 900 seconds (15 minutes).
4. Finally, the user is redirected and the click count on the MongoDB record is asynchronously incremented.

## License

This project is licensed under the ISC License.
