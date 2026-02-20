# API Setup Instructions

## Setting the API URL

The application is ready to perform CRUD operations. To connect it to your API:

### Option 1: Set URL in the Service (Recommended for Development)

Edit `src/app/services/data.ts` and update the `apiUrl` property:

```typescript
private apiUrl = 'https://your-api-url.com/api/items';
```

### Option 2: Set URL Dynamically at Runtime

In your component (e.g., `app.ts`), inject the DataService and set the URL:

```typescript
import { DataService } from './services/data';

constructor(private dataService: DataService) {
  this.dataService.setApiUrl('https://your-api-url.com/api/items');
}
```

## API Requirements

Your API should support the following endpoints:

- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get item by ID
- `POST /api/items` - Create new item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### Expected Data Format

```json
{
  "id": 1,
  "name": "Item Name",
  "description": "Item Description"
}
```

## Running the Application

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser at `http://localhost:4200`

## Features

- View all items in a grid layout
- Add new items
- Edit existing items
- Delete items with confirmation
- Responsive design
- Error handling with console logging
