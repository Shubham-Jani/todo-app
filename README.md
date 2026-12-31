# Todo App

Todo app with a React frontend, an ASP.NET Core API and SQL Server.

You need the .NET 11 SDK, Node 20+, pnpm and a SQL Server instance.

## Running it

Start SQL Server (skip this if you already have one):

```bash
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=<password>" \
  -p 1433:1433 --name mssql -d mcr.microsoft.com/mssql/server:2022-latest
```

Set the connection string and start the API:

```bash
cd backend
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost,1433;Database=TodoDb;User Id=sa;Password=<password>;TrustServerCertificate=True;"
dotnet run --launch-profile http
```

The database and some sample todos are created on the first run.

In another terminal, start the frontend:

```bash
cd frontend
pnpm install
pnpm dev
```

Then open http://localhost:5173. The API runs on http://localhost:5000; to use a different URL, copy `.env.example` to `.env` and change it there.

## Notes

- New todos get a temporary negative ID until the API returns the real one.
- Search and pagination happen in the browser, as the assignment asked for client-side pagination.
- I used `EnsureCreated()` instead of migrations because there is only one table.
