# Send Money

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd send-money
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Backend Configuration
   PORT=3001
   NODE_ENV=development
   
   # Frontend Configuration
   VITE_API_URL=http://localhost:3001
   ```

### Development

**Start both frontend and backend in development mode:**
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend development server on `http://localhost:5173`

**Or start them separately:**

Backend only:
```bash
npm run dev:backend
```

Frontend only:
```bash
npm run dev:frontend
```

### Testing

**Run backend tests:**
```bash
npm test
```

**Run tests in watch mode:**
```bash
cd backend && npm test -- --watch
```

### Building for Production

**Build the frontend:**
```bash
npm run build
```

**Start the backend in production:**
```bash
cd backend && npm run build && npm start
```

Run tests with:
```bash
npm test
```

