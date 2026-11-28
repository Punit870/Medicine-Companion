import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

import AppLayout from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";

import "./App.scss";

function PlaceholderPage({ title, description }) {
  return (
    <section className="page-placeholder">
      <p className="eyebrow">COMING NEXT</p>
      <h1>{title}</h1>
      <p className="muted-text">{description}</p>
    </section>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />

            <Route
              path="/assistant"
              element={
                <PlaceholderPage
                  title="AI Assistant"
                  description="Your medication assistant will be built here."
                />
              }
            />

            <Route
              path="/schedule"
              element={
                <PlaceholderPage
                  title="Medication Schedule"
                  description="Manage your medication routine here."
                />
              }
            />

            <Route
              path="/profile"
              element={
                <PlaceholderPage
                  title="Your Profile"
                  description="Your personal details and preferences will appear here."
                />
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;