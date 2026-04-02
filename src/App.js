import React from "react";
import SkillList from "./SkillList";
import Leaderboard from "./Leaderboard";
import Dashboard from "./Dashboard";

function App() {
  return (
    <div>
      <h1>SkillBridge</h1>

      <SkillList />
      <Leaderboard />
      <Dashboard />
    </div>
  );
}

export default App;