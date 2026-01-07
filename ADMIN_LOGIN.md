# How to Login as Admin

Admin accounts cannot be created through the registration form. You need to create an admin user manually. Here are the methods:

## Method 1: Using the Script (Recommended)

1. Make sure your backend `.env` file is configured with the correct MongoDB URI.

2. Run the admin creation script:
   ```bash
   cd backend
   npm run create-admin
   ```

3. The script will create an admin user with these default credentials:
   - **Email:** `admin@bloodlink.com`
   - **Password:** `admin123`

4. Login at: http://localhost:5173/login

5. **Important:** Change the password after first login!

## Method 2: Using MongoDB Shell

1. Connect to your MongoDB database:
   ```bash
   mongosh
   # or
   mongo
   ```

2. Switch to your database:
   ```javascript
   use blood-link
   ```

3. Create the admin user (you'll need to hash the password first):
   ```javascript
   // Install bcrypt in Node.js to hash password, or use online bcrypt tool
   // For now, you can use this pre-hashed password for "admin123"
   db.users.insertOne({
     email: "admin@bloodlink.com",
     password: "$2a$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq",
     role: "admin",
     profile: {
       name: "Admin User"
     },
     isActive: true,
     createdAt: new Date(),
     updatedAt: new Date()
   })
   ```

   **Note:** The password hash above is just an example. Use the script method for proper password hashing.

## Method 3: Using MongoDB Compass or Atlas

1. Open MongoDB Compass or connect to MongoDB Atlas
2. Navigate to the `blood-link` database
3. Open the `users` collection
4. Insert a new document with:
   ```json
   {
     "email": "admin@bloodlink.com",
     "password": "<bcrypt-hashed-password>",
     "role": "admin",
     "profile": {
       "name": "Admin User"
     },
     "isActive": true,
     "createdAt": new Date(),
     "updatedAt": new Date()
   }
   ```

## Creating a Custom Admin User

To create an admin with custom email/password, you can modify the script:

1. Edit `backend/scripts/createAdmin.js`
2. Change the email and password values
3. Run: `npm run create-admin`

Or create a new script file for custom admin creation.

## Default Admin Credentials

After running the script:
- **Email:** `admin@bloodlink.com`
- **Password:** `admin123`

## Troubleshooting

### Script fails to connect to MongoDB
- Check your `backend/.env` file has the correct `MONGODB_URI`
- Ensure MongoDB is running (local) or Atlas connection is working

### "Admin user already exists" message
- The admin user is already created
- Use the default credentials to login
- If you forgot the password, delete the user from MongoDB and run the script again

### Password not working
- Make sure you're using the exact email: `admin@bloodlink.com`
- Password is case-sensitive: `admin123`
- If still not working, delete the user and recreate it

## After Login

Once logged in as admin, you can:
- View and verify Blood Banks
- View and verify Hospitals
- View system-wide analytics
- Remove users if needed
- Manage the entire platform

