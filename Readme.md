# Recipes API (Node.js)

A small RESTful API for managing recipes built with Node.js. This project demonstrates a simple project structure with controllers, models, routers, and a database configuration.

**Project structure**
- `server.js`: App entry point and server setup.
- `Controllers/recipesController.js`: Route handlers for recipe operations.
- `Routers/recipesRouter.js`: Express router exposing recipe endpoints.
- `Models/recipesSchema.js`: Recipe data schema (Mongoose or plain JS schema).
- `Database/dbConfig.js`: Database connection/configuration.

**Prerequisites**
- Node.js (v14+ recommended)
- npm (comes with Node.js)
- A database configured in `Database/dbConfig.js` (MongoDB, PostgreSQL, etc.)

Installation

1. Install dependencies

```powershell
npm install
```

2. Configure environment variables

- Create a `.env` file (or edit `Database/dbConfig.js`) and set any required variables, for example:

```
PORT=3000
DB_URL=mongodb://localhost:27017/recipes_db
```

3. Start the server

```powershell
npm start
```

If `package.json` defines a `dev` script (e.g., with `nodemon`):

```powershell
npm run dev
```

API Endpoints

Assuming the router is mounted at `/recipes` in `server.js`, the main endpoints are:

- **GET** `/recipes` : List all recipes
- **GET** `/recipes/:id` : Get a recipe by ID
- **POST** `/recipes` : Create a new recipe
	- Body example (JSON):
		```json
		{
			"title": "Pancakes",
			"ingredients": ["flour", "milk", "egg"],
			"instructions": "Mix and cook on a hot pan."
		}
		```
- **PUT** `/recipes/:id` : Update an existing recipe
	- Body: same shape as POST
- **DELETE** `/recipes/:id` : Delete a recipe

Quick curl examples (PowerShell users can paste these into Git Bash or use Postman):

```bash
# List recipes
curl http://localhost:3000/recipes

# Create recipe
curl -X POST http://localhost:3000/recipes -H "Content-Type: application/json" -d '{"title":"Pancakes","ingredients":["flour","milk","egg"],"instructions":"Mix and cook."}'
```

Notes

- Ensure `Database/dbConfig.js` is updated to match your chosen DB and credentials.
- The codebase separates concerns: routers -> controllers -> models.
- If the project uses Mongoose, run your MongoDB instance before starting.

Troubleshooting

- Port in use: change `PORT` in `.env` or `server.js`.
- DB connection errors: verify `DB_URL` and that your DB is running.

Want changes?

If you'd like I can:
- add example environment files (`.env.example`),
- add a Postman collection or simple tests, or
- document the exact payloads and response shapes from your controllers.

License

This project is unlicensed — add a license if you plan to publish it.

**API Documentation Link**
  ---> https://documenter.getpostman.com/view/50350220/2sB3dLTBRa.
