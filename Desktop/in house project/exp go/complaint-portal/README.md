# Complaint Portal

A mobile application for managing complaints in educational institutions.

## Features
- Student complaint submission
- Professor complaint management
- Admin dashboard and user management
- Real-time notifications
- Role-based access control

## Deployment

To deploy this application, follow these steps:

1. **Deploy the Backend**:
   - Go to [Render.com](https://render.com) and create a new Web Service
   - Connect your repository
   - Set build command to `npm install`
   - Set start command to `npm run start:prod`
   - Add environment variables:
     - `MONGO_URI` - Your MongoDB connection string
     - `JWT_SECRET` - A secure JWT secret (generate with `npm run generate:jwt`)
     - `PORT` - 3000
     - `ADMIN_EMAIL` - Admin email
     - `ADMIN_PASSWORD` - Admin password

2. **Update Mobile App Configuration**:
   - Open [services/MongoDBService.ts](file:///c%3A/Users/asthi/Desktop/in%20house%20project/exp%20go/complaint-portal/services/MongoDBService.ts#L11-L11)
   - Update `DEPLOYED_BACKEND_URL` with your Render URL

3. **Deploy the Mobile App**:
   - Run `npm run deploy` for detailed instructions
   - Or run `npx eas build --platform all --profile production`

## Development

### Running Locally
1. Install dependencies: `npm install`
2. Start backend server: `npm run server`
3. Start mobile app: `npm run expo`

### Testing
- Run all tests: `npm run test-full`
- Test roles: `npm run test-roles`
- Test connectivity: `npm run test-connectivity`

## Scripts
- `npm run deploy` - Deployment guidance
- `npm run generate:jwt` - Generate secure JWT secret
- `npm run test:deployed` - Test deployed backend
