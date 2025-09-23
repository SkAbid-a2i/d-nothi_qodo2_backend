# Complete Bcrypt Deployment Fix for Render

## Problem
The application is failing to start on Render with the error:
```
Error: Cannot find module 'bcrypt'
```

This happens because:
1. The TypeScript source files have been updated to use `bcryptjs`
2. But the compiled JavaScript files in the `dist` directory still reference `bcrypt`
3. The build process on Render is not properly recompiling the TypeScript files

## Solution

### Step 1: Update TypeScript Files
Ensure all TypeScript files import `bcryptjs` instead of `bcrypt`:

```typescript
// Change from:
import bcrypt from 'bcrypt';

// Change to:
import bcrypt from 'bcryptjs';
```

Files that need to be updated:
- [src/controllers/authController.ts](file:///d:/Project/Qodo2/backend/src/controllers/authController.ts)
- [src/controllers/userController.ts](file:///d:/Project/Qodo2/backend/src/controllers/userController.ts)
- [src/database/seed.ts](file:///d:/Project/Qodo2/backend/src/database/seed.ts)
- [src/database/simpleSeed.ts](file:///d:/Project/Qodo2/backend/src/database/simpleSeed.ts)

### Step 2: Update package.json
Ensure `package.json` has the correct dependencies:

```json
{
  "dependencies": {
    "bcryptjs": "^2.4.3"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.2"
  }
}
```

### Step 3: Update render.yaml
Update the build command to properly reinstall dependencies and recompile TypeScript:

```yaml
buildCommand: npm uninstall bcrypt && npm install bcryptjs @types/bcryptjs && npm run build
```

### Step 4: Clean and Rebuild Locally
Before deploying, clean and rebuild the project locally:

```bash
# Navigate to backend directory
cd backend

# Remove node_modules and dist directory
rm -rf node_modules dist

# Reinstall dependencies
npm install

# Build the project
npm run build
```

### Step 5: Verify Compiled Files
Check that the compiled JavaScript files in `dist` directory now import `bcryptjs`:

In `dist/controllers/authController.js`:
```javascript
const bcrypt_1 = __importDefault(require("bcryptjs"));
```

In `dist/controllers/userController.js`:
```javascript
const bcrypt_1 = __importDefault(require("bcryptjs"));
```

In `dist/database/seed.js`:
```javascript
const bcrypt_1 = __importDefault(require("bcryptjs"));
```

## Alternative Solution: Force Rebuild on Render

If the above steps don't work, modify the `render.yaml` build command to force a complete rebuild:

```yaml
buildCommand: rm -rf node_modules dist && npm install && npm run build
```

This ensures that:
1. All existing dependencies and compiled files are removed
2. Fresh dependencies are installed (including bcryptjs)
3. TypeScript files are recompiled with the correct imports

## Testing Locally

To test the fix locally:

1. Start the database (if using local TiDB)
2. Run the build command:
   ```bash
   npm run build
   ```
3. Start the server:
   ```bash
   npm start
   ```

If the server starts without errors, the fix is working correctly.

## Additional Notes

1. `bcryptjs` is a pure JavaScript implementation of bcrypt and works across all platforms
2. `bcrypt` is a native Node.js module that can have platform compatibility issues
3. Always ensure that both the source TypeScript files and the compiled JavaScript files use the same bcrypt library