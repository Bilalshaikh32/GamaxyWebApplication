# Gamaxy

Gamaxy is an academic team project built as a gaming portal. It combines a browser-game catalog with account registration, favorites, ratings, a creator area for uploaded games, and an admin area for managing the catalog.

**Stack:** C#, ASP.NET Core MVC on .NET 8, Razor views, Entity Framework Core 8, SQL Server, and JavaScript.

**Attribution:** Sheikh Muhammad Bilal contributed to Gamaxy as part of the academic team. This repository is a shared project snapshot; its original import does not establish who wrote each feature. The areas below describe team work, not a claim of individual ownership.

## Reviewer shortcuts

| Start here | What the source shows |
| --- | --- |
| [HomeController](GamaxyWebApplication/GamaxyWebApplication/Controllers/HomeController.cs) and [account views](GamaxyWebApplication/GamaxyWebApplication/Views/Home) | MVC actions for registration, login, email verification, favorites, and ratings |
| [LauncherController](GamaxyWebApplication/GamaxyWebApplication/Controllers/LauncherController.cs) and [AdminController](GamaxyWebApplication/GamaxyWebApplication/Controllers/AdminController.cs) | Creator uploads, game history, and administrative management |
| [ApplicationDbContext](GamaxyWebApplication/GamaxyWebApplication/Data/ApplicationDbContext.cs) and [EF Core migrations](GamaxyWebApplication/GamaxyWebApplication/Migrations) | SQL Server model for accounts, games, ratings, and related data |
| [Stellar Assault entrypoint](GamaxyWebApplication/GamaxyWebApplication/wwwroot/games/static/bubbleshooter/index.html) and [regression tests](tests/stellar-assault.test.mjs) | A standalone JavaScript game with a tested retry flow; the folder name is historical |

## Try the standalone game and tests

With Node.js 20 or later, run this from the repository root:

```sh
node --test tests/stellar-assault.test.mjs
```

For a visual check without .NET or SQL Server, serve the game folder on loopback:

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory GamaxyWebApplication/GamaxyWebApplication/wwwroot/games/static/bubbleshooter
```

Open `http://127.0.0.1:8000/`. Click **Start Mission**, let the game reach **Game Over**, then click **Try Again**. The overlay should close, the score should reset to zero, and active play should resume. Use a synthetic player name if you test the browser-local score list.

**Verified:** The test harness executes the checked-in game script and invokes the registered Start Mission and Try Again handlers with browser API stubs. The base snapshot passed the start test and failed the retry test because the Game Over overlay stayed visible. Both tests passed after the fix. The retry test also checks that held controls reset and only one animation callback is pending immediately after restarting.

**Not verified by these tests:** Browser visuals, canvas rendering, mobile controls, the live animation loop, Razor pages, database flows, email, payments, and other external integrations.

## Full portal: local setup

1. Install the .NET 8 SDK and use a disposable local SQL Server database. On Windows, Visual Studio with the ASP.NET and web development workload can open [the solution](GamaxyWebApplication/GamaxyWebApplication.sln). The project targets ASP.NET Core rather than classic .NET Framework.
2. The legacy startup code has a hardcoded database setting. **Do not run it as-is.** In a local-only, uncommitted copy of [Program.cs](GamaxyWebApplication/GamaxyWebApplication/Program.cs), replace the database value assigned to `cs` with `builder.Configuration.GetConnectionString("Gamaxy") ?? throw new InvalidOperationException("Configure a local Gamaxy database.")`. Set `ConnectionStrings__Gamaxy` privately to your local development database. Do not commit credentials or connect to services named in the legacy configuration.
3. From the project folder, restore and build. With a compatible EF Core 8 CLI installed, apply the checked-in migrations **only** to the disposable development database:

```sh
cd GamaxyWebApplication/GamaxyWebApplication
dotnet restore
dotnet build --no-restore
dotnet ef database update
dotnet run --launch-profile https
```

4. Use the local URL printed at startup. For a manual MVC smoke test, open `/Home/Games` and `/Home/Login`; then use synthetic accounts and a development mail sink if you choose to exercise verification. Do not exercise external integrations until they are safely configured or disabled.

The full portal build and runtime checks were not completed in the review environment because a .NET SDK and configured local SQL Server were not available. This is an academic demo, not a production deployment.
