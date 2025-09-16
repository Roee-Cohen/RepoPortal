## 📡 RepoPortal

RepoPortal is the client-facing Angular application in the Repository Platform.
It provides users with a clean interface to browse repositories, manage favorites, and view analysis reports from RepoAnalyzer via RepoGateway.

## 🖥 UI Screenshots

Login Page  
![Home Page](./screenshots/login.PNG)

About Page  
![About Page](./screenshots/about.PNG)

Repo Page
![Repo Page](./screenshots/repo_page.PNG)

Repo Search  
![Repo Search](./screenshots/search.PNG)

Favorites  
![Favorites](./screenshots/favorites.PNG)

Analysis Report  
![Analysis Report](./screenshots/analysis_view.PNG)

## ✨ Features

🛠 Repository Browsing

- Search repositories by name or topic
- View repository metadata: stars, forks, issues, last update, primary language
- Display analysis reports including Health Score

⭐ Favorites Management

- Add/remove repositories to/from favorites
- Favorites are synced with backend via RepoGateway
- Updates dynamically when a repository is re-favorited

🚦 Notifications

- Alerts for analysis updates
- Error handling for API failures with user-friendly messages

🖥 UI Components

- Repository List: Displays repository cards with metadata
- Favorites List: Shows user's favorited repositories
- Search Bar: Filter repositories by name or topic
- Analysis Report: Detailed view including Health Score and repository activity

🔒 Secure Configuration

- API base URL stored in environment.ts
- Tokens and secrets managed by backend; frontend never stores sensitive data

📝 Logging & Error Handling

- Console logging during development
- User-friendly alerts on API or network errors

🏗 Architecture

```
flowchart LR
  User --> RepoPortal[Angular SPA]
  RepoPortal --> RepoGateway
  RepoGateway --> RepoAnalyzer
  RepoAnalyzer --> Postgres[(PostgreSQL DB)]
  RepoAnalyzer --> RabbitMQ[(RabbitMQ Bus)]
```

## ⚙ App Configuration

src/environments/environment.ts

```
export const environment = {
  production: false,
  signalR: 'http://localhost:5001/hubs/reports',
  authApiUrl: 'http://localhost:5001/api/Auth',
  repoApiUrl: 'http://localhost:5001/api/Repo',
  favoritesApiUrl: 'http://localhost:5001/api/Favorites',
};
```

🚀 Run Locally

```
# Install dependencies
npm install

# Run Angular app
ng serve

# Navigate to
http://localhost:4200
```

## 🧩 Related Services

- RepoGateway: API for favorites, search, and analysis reports
- RepoAnalyzer: Backend analysis engine
- Client (RepoPortal): Angular SPA

## 📌 Tradeoffs & Next Steps

- Implement components with ARIA
- Implement advanced filtering and sorting
- Add unit and integration tests
- Add e2e tests with Cypress
- Dark mode and responsive design improvements
- Run on Apollo
- Add refresh tokens

## 📜 License

MIT
