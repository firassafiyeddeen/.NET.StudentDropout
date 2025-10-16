# StudentExpel

StudentExpel is a web-based platform designed to predict student dropout risks using machine learning models. It provides tools for generating reports, analyzing data, and offering insights into student performance and expulsion risks.

## Features

- **Machine Learning Integration**: Predict student expulsion risks using trained ML models.
- **Report Generation**: Generate detailed PDF reports for student predictions.
- **File-Based Routing**: Built with [TanStack Router](https://tanstack.com/router) for efficient navigation.
- **Data Fetching**: Supports data fetching with TanStack Query and route loaders.
- **State Management**: Manage application state using TanStack Store.
- **Testing**: Includes [Vitest](https://vitest.dev/) for unit testing.
- **Styling**: Styled using CSS.

## Technology Stack

- **Backend**: ASP.NET Core (.NET 8)
- **Frontend**: React with TypeScript (Vite)
- **Machine Learning**: ML.NET
- **Routing**: TanStack Router
- **State Management**: TanStack Store
- **Testing**: Vitest
- **PDF Generation**: Puppeteer Sharp

## Prerequisites

- .NET 8 SDK
- Node.js (LTS) & npm
- (Optional) Python / PowerShell if extending ML build scripts

## Configuration

### 1. Backend `appsettings.json`
`StudentExpel/appsettings.json` contains application configuration.

Example:
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft": "Warning",
      "Microsoft.Hosting.Lifetime": "Information"
    }
  },
  "AllowedHosts": "*",
  "OpenAI": {
    "ApiKey": "YOUR_OPENAI_API_KEY",
    "AssistantId": "YOUR_ASSISTANT_ID"
  }
}
```
Replace the values in `OpenAI` with your own. Do NOT commit real secrets. Prefer using:
- Environment variables
- A secure secret manager in production
- AssistantId  - is preconfigured assistand with pdf file as a context for answer;


### 2. Frontend `.env`
`StudentExpel/ClientApp/.env` holds Vite environment variables.

Example:
```
VITE_API_URL=https://your-production-api.example.com
//VITE_API_URL=https://localhost:7146
```
Notes:
- `VITE_API_URL` should match the HTTPS URL the ASP.NET app listens on (check console output when running backend).
- Never store sensitive secrets in the frontend `.env` (values are exposed to the browser).

### 3. HTTPS & Certificates
Ensure the ASP.NET Dev Certificate is trusted:
```bash
dotnet dev-certs https --trust
```

## Running Locally

### 1. Clone
```bash
git clone https://github.com/VReal-Soft-Company/.NET.StudentExpel.git
cd .NET.StudentExpel
```

### 2. Backend restore & run
```bash
dotnet restore
cd StudentExpel
dotnet run
```
The backend will start (note the HTTPS port in the output, e.g. `https://localhost:7146`).

### 3. Frontend install & run (in new terminal)
```bash
cd StudentExpel/ClientApp
npm install
npm run dev
```
Open the URL shown by Vite (typically `http://localhost:5173`). The frontend uses `VITE_API_URL_DEV` to call the local backend.

### 4. Rebuilding / Training ML Model (optional)
The ML project `ML.Engine` can be extended. Adjust scripts or `MLStudentExpelModel.mbconfig` as needed, then regenerate the consumption classes.

## Production Build

Frontend production build:
```bash
cd StudentExpel/ClientApp
npm run build
```
You can serve the generated `dist` folder via the ASP.NET app or a static file host / CDN. To integrate with ASP.NET, copy or configure static file serving pointing to the build output.

## Environment Variable Overview

| Name | Location | Purpose |
|------|----------|---------|
| VITE_API_URL | ClientApp `.env` | Base URL for production API calls |
| OpenAI:ApiKey | User Secrets / env / secure store | OpenAI authentication |
| OpenAI:AssistantId | User Secrets / env | OpenAI assistant identifier |

## Security Best Practices
- Do not commit real API keys or secrets.
- Use HTTPS locally and in production.
- Apply rate limiting / validation on API endpoints as needed.

## Troubleshooting
- If CORS errors occur, configure CORS in `Program.cs` for the frontend origin.
- If the frontend cannot reach the backend, verify `VITE_API_URL` and backend port.
- For SSL issues, re-run `dotnet dev-certs https --trust`.



