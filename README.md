# Cloud Catalog

## Project Description
Cloud Catalog is a web application developed to display cloud services and their operational status. It provides a customized user interface and two backend API endpoints to retrieve cloud service details and server status.

## Student Details
- **Name:** Gopika P
- **Roll Number:** 2648025

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- GitHub
- Vercel

## Project Structure
- `server.js` - Backend Express server
- `public/index.html` - Frontend webpage
- `package.json` - Project configuration and dependencies
- `package-lock.json` - Dependency version information
- `.gitignore` - Files excluded from Git
- `README.md` - Project documentation

## API Endpoints

### 1. Services API
**Method:** GET  
**Endpoint:** `/api/services`

Returns the available cloud services, including their service ID, name, category and pricing model.

### 2. Status API
**Method:** GET  
**Endpoint:** `/api/status`

Returns the server status, developer information and deployment environment.

## How to Run the Project Locally

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies using:

   `npm install`

5. Start the server using:

   `node server.js`

6. Open the application in your browser:

   `http://localhost:8080`

## Local Execution vs Vercel Deployment

Locally, the Cloud Catalog runs on your computer using Node.js and Express. The server listens on port 8080 by default, so you access the application through http://localhost:8080. This local setup is useful for development, testing, and debugging before publishing changes. On Vercel, the application is deployed to a cloud hosting environment and receives requests through Vercel's platform-managed routing. The server uses the PORT environment variable when one is provided, rather than relying only on the local default. Visitors access the deployed application through its public HTTPS URL, without starting the server or installing project dependencies on their own computers independently.

## Deployment Links

- **Live Application:** https://cloud-catalog-hazel.vercel.app/
- **GitHub Repository:** https://github.com/gopiikaa/cloud-catalog

## Project Status

Successfully developed, tested locally, uploaded to GitHub and deployed on Vercel. The homepage and both API endpoints have been verified on the live deployment.