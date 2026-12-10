# Hemuppgift

The solution has two parts:

- **API**
- **client**

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (LTS) with npm
- A trusted ASP.NET Core HTTPS development certificate. Both apps run over HTTPS and share this certificate.

### One-time HTTPS setup

Run these from the repository root:

```bash
# Create and trust the .NET development certificate
dotnet dev-certs https --trust

# Export it so the Vite dev server can use it (creates client/.https/localhost.pem and localhost.key)
dotnet dev-certs https --export-path client/.https/localhost.pem --format PEM --no-password
```

## Start the applications

Start the API first, then the client. Run each one in its own terminal.

### 1. API

```bash
cd API
dotnet watch
```

### 2. Client

```bash
cd client
npm install   # first time only
npm run dev
```

Open the URL that Vite prints.
