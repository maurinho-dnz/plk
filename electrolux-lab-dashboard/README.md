# Electrolux Lab Dashboard

Welcome to the Electrolux Lab Dashboard project! This application serves as a laboratory dashboard for managing and viewing laboratory results, as well as user authentication.

## Project Structure

The project is organized as follows:

```
electrolux-lab-dashboard
├── public
│   └── index.html          # Main HTML file for the application
├── src
│   ├── main.tsx           # Entry point for the React application
│   ├── App.tsx            # Main App component with routing
│   ├── pages               # Contains all page components
│   │   ├── Home           # Home page component
│   │   │   └── Home.tsx
│   │   ├── Results        # Results page component
│   │   │   └── Results.tsx
│   │   └── Auth           # Authentication components
│   │       ├── Login.tsx
│   │       └── Register.tsx
│   ├── components          # Reusable components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   └── LabResultCard.tsx
│   ├── routes              # Routing configuration
│   │   └── index.tsx
│   ├── services            # API service functions
│   │   └── api.ts
│   ├── hooks               # Custom hooks
│   │   └── useAuth.ts
│   ├── store               # Global state management
│   │   └── index.ts
│   ├── styles              # Styles and themes
│   │   ├── theme.ts
│   │   └── globals.css
│   ├── utils               # Utility functions
│   │   └── formatters.ts
│   └── types               # TypeScript types and interfaces
│       └── index.ts
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
├── vite.config.ts          # Vite configuration file
├── .gitignore              # Git ignore file
└── README.md               # Project documentation
```

## Getting Started

To get started with the Electrolux Lab Dashboard, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd electrolux-lab-dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the application:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Features

- **Home Page:** Displays the main dashboard content.
- **Results Page:** Shows laboratory test results.
- **User Authentication:** Allows users to log in and register.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.