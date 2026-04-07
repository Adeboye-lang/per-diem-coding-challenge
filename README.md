# Per Diem Restaurant Menu App 

A full-stack restaurant menu aggregator powered by the Square Catalog API. The application is composed of a Node.js/Express backend that proxies and caches menu data, and a Next.js (React 19) frontend that presents a beautiful, responsive user interface.

## Setup and Run Instructions

### Prerequisites
- Docker & Docker Compose
- Node.js (v20+) & npm (if running locally without Docker)
- A Square Developer account and Access Token

### Environment Variables

**Backend (`backend/.env`):**
Copy `backend/.env.example` to `backend/.env` and update the values:
```env
# Square API Configuration
SQUARE_ACCESS_TOKEN=your_square_sandbox_token_here
SQUARE_ENVIRONMENT=sandbox

# Server Configuration
PORT=3000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3001

# Cache Configuration
CACHE_TTL=300000

# Logging
LOG_LEVEL=info
```

**Frontend (`my-app/.env.local`):**
Create `my-app/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Using Docker (Recommended)
1. Ensure `.env` files are created as shown above.
2. From the project root, run:
   ```bash
   docker-compose up --build
   ```
3. Access the frontend app at `http://localhost:3001` and the backend API at `http://localhost:3000`.

### Running Locally (Without Docker)
1. Start a local Redis instance (port 6379).
2. **Start Backend**: 
   ```bash
   cd backend
   npm install
   npm run dev
   ```
3. **Start Frontend**: 
   ```bash
   cd my-app
   npm install
   npm run dev
   ```
4. Access the frontend app at `http://localhost:3001`.

## Architecture Decisions and Trade-offs

- **Backend as a Proxy Layer**: We introduced an Express backend to serve as an intermediary to the Square API. This abstracts away the complexity of handling raw Square API payloads, ensures the Square Access Token remains secure on the server side instead of the client, and allows us to perform manual filtering of items by location.
- **Redis Caching**: We implemented a 5-minute TTL cache in Redis for Catalog data. Since menus change infrequently during the day, this reduces latency and API quota usage significantly while keeping data reasonably fresh.
- **Frontend Stack**: We used the Next.js App Router with React 19 and vanilla CSS (with some utilities). The app fetches dynamic data on the client side using robust custom hooks and an API client. We used custom skeletons instead of basic loaders to give users a high-quality perceptual performance. 
- **Monorepo Structure**: Placed both `backend` and `my-app` into a single root repository integrated with `docker-compose.yml` for unified simplified orchestration.
- **Trade-off (Data Aggregation)**: The manual category and item aggregation in `catalogService.ts` groups items efficiently and fetches categories correctly, but currently iterates through related objects in the proxy. For extremely large menus (thousands of items), this operation cost scales linearly. The Redis cache mitigates this downside considerably.

## Assumptions or Limitations

- **Assumed Square Catalog Structure**: The application assumes items and categories are consistently linked using `itemData.categories` or `itemData.reportingCategory`. Variations are dynamically parsed based on standard Square data structures.
- **Rate Limits**: The backend is subject to Square API rate limits. While the caching mechanism helps alleviate this, there is currently no exponential backoff or retry mechanism implemented in the proxy layer if Square drops a request.
- **Images**: Assumes the first image in `itemData.imageIds` is the primary picture for the item. If an item does not have an image, it degrades gracefully to a fallback placeholder.
- **Single Location Focus**: The UI natively supports selecting a specific location and fetching its menu dynamically, but it is currently optimized for typical restaurant use-cases rather than massive enterprise multi-location aggregation in a single view.
