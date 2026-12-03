import { useState , useEffect } from "react";
import "./App.css";
import NavBar from "./components/NavBar.jsx";
import StatCard from "./components/StatCard.jsx";
import SleepStudyForm from "./components/SleepStudyForm.jsx";
import EntryList from "./components/EntryList.jsx";
import BreakQuiz from "./components/BreakQuiz.jsx";
import WeeklyChart from "./components/WeeklyChart.jsx";

function App() {
  // Keeps track of the current page
  const [activeView, setActiveView] = useState("dashboard");

  // Stores all sleep and study entries (loaded from local storage on startup)
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem("entries");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Saves entries to local storage whenever they change
  useEffect(() => {
    localStorage.setItem("entries", JSON.stringify(entries));
  }, [entries]);
  

  // Adds a new entry to the list
  function addEntry(newEntry) {
    setEntries([newEntry, ...entries]);
  }
  // Removes the entry with the matching id
  function deleteEntry(id) {
    setEntries(entries.filter((entry) => entry.id !== id));
  }
  // Returns the application
  return (
    <div className="app">

      {/* Main navigation */}
      <NavBar
        activeView={activeView}
        setActiveView={setActiveView}
      />

      <main>

        {/* Display the selected page */}
        {activeView === "dashboard" && (
          <Dashboard
            entries={entries}
            onAddEntry={addEntry}
            onDeleteEntry={deleteEntry}
          />
        )}

        {activeView === "weekly" && (
          <WeeklySummary entries={entries} />
        )}

      </main>

      {/* Footer with my name and project information */}
      <footer className="footer">
        <p>REM | Created by Makayla Hardware</p>

        <p>
          REM helps college students balance their sleep
          and study habits to avoid becoming overwhelmed.
        </p>

        <p>Sleep better. Study smarter. Find your balance.</p>
      </footer>

    </div>
  );
}

// Main dashboard
function Dashboard(props) {
  // Read the entries from props
  const entries = props.entries;

  // Calculate the average hours of sleep
  let averageSleep = 0;

  if (entries.length > 0) {
    const totalSleep = entries.reduce(
      (total, entry) => total + entry.sleep,
      0
    );
    // Calculates the average sleep and rounds it to one decimal place
    averageSleep = (totalSleep / entries.length).toFixed(1);
  }

  // Calculates the total hours studied
  const totalStudy = entries.reduce(
    (total, entry) => total + entry.study,
    0
  );

  // Determines whether a balance message needs to be displayed
  let balanceMessage = "Start tracking!";

  if (entries.length > 0) {
    if (Number(averageSleep) >= 7) {
      balanceMessage = "Looking balanced!";
    } else {
      balanceMessage = "Get more sleep!";
    }
  }

  // Returns the dashboard with all the components associated with it
  return (
    <section className="dashboard">

      {/* Dashboard heading */}
      <div className="dashboard-heading">
        <h2>Dashboard</h2>
        <p>Track your sleep and study habits here.</p>
      </div>
      {/* Statistics cards */}
      <div className="stats-grid">

        <StatCard
          icon="🌙"
          title="Avg Sleep"
          value={`${averageSleep} hrs/night`}
        />

        <StatCard
          icon="📖"
          title="Total Study"
          value={`${totalStudy} hrs`}
        />

        <StatCard
          icon="⚖️"
          title="Balance"
          value={balanceMessage}
        />

      </div>

      {/* Sleep and study form and recent entries */}
      <div className="dashboard-grid">

        <SleepStudyForm
          entries={entries}
          onAddEntry={props.onAddEntry}
        />

        <EntryList
          entries={entries}
          onDeleteEntry={props.onDeleteEntry}
        />

      </div>
      {/* Break quiz section */}
      <BreakQuiz />

    </section>
  );
}

// Weekly summary page
function WeeklySummary(props) {
  // Read the entries from props
  const entries = props.entries;

  // Calculates total sleep hours
const totalSleep = entries.reduce(function (total, entry) {
  return total + Number(entry.sleep);
}, 0);
// Calculates total study hours
const totalStudy = entries.reduce(function (total, entry) {
  return total + Number(entry.study);
}, 0);

  // Returns the weekly summary with all the components associated with it
  return (
  
    <section className="weekly-summary">
      <h2>Weekly Summary</h2>
      <p>View your sleep and study statistics for the past week.</p>

      {/* Statistics cards */}
      <div className="stats-grid">

        <StatCard
          icon="🌙"
          title="Total Sleep"
          value={`${totalSleep} hrs`}
        />

        <StatCard
          icon="📖"
          title="Total Study"
          value={`${totalStudy} hrs`}
        />

      </div>
      <WeeklyChart entries={entries} />
      <p>Total entries: {entries.length}</p>
    </section>
  );
}

// Make App available to main.jsx
export default App;