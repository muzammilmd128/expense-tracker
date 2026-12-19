import { useState } from 'react'
import './App.css'

/**
 * Expense Tracker - Frontend Starter
 *
 * Next steps (we will implement together):
 * - Auth pages (Login / Register)
 * - Protected routes
 * - Dashboard, Expenses, Groups pages
 * - Axios API client pointing to http://localhost:8080
 */

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header>
        <h1>Expense Tracker</h1>
        <p>Splitwise-lite • React + Spring Boot</p>
      </header>

      <main>
        <section className="card">
          <h2>Project Status</h2>
          <p>Frontend scaffold is ready.</p>
          <p>Backend entities &amp; H2 config are ready.</p>
          <p>Next: Authentication (JWT) + real pages.</p>
        </section>

        <section className="card">
          <p>Vite + React is working</p>
          <button onClick={() => setCount((c) => c + 1)}>
            count is {count}
          </button>
        </section>
      </main>

      <footer>
        <small>Personal full-stack project</small>
      </footer>
    </div>
  )
}

export default App
