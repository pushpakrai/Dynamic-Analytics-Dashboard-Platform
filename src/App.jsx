import React, { useState } from 'react'
import './App.css';
import Dashboard from './components/Dashboard';
import ThemeToggle from "./components/theme-toggle"

function App() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8 max-w-7xl">
        <header className="mb-8 sm:mb-8 text-center relative">
          <div className="absolute top-0 right-0 -mt-2 sm:mt-0">
            <ThemeToggle />
          </div>

          <div className="inline-flex items-center gap-3 sm:gap-3 mb-3 sm:mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Dynamic Dashboard
            </h1>
          </div>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg font-medium px-4 sm:px-0">
            Powerful widget management built with React, Tailwind & Redux
          </p>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mt-3 sm:mt-4"></div>
        </header>
        <Dashboard />
      </div>
    </div>
  )
}

export default App
