import React from "react";

const Leaderboard = () => {
  const users = [
    { name: "Rahul", contributions: 10 },
    { name: "Harini", contributions: 8 },
    { name: "Praneel", contributions: 12 },
  ];

  return (
    <div>
      <h2>Top Contributors</h2>
      <ol>
        {users.sort((a, b) => b.contributions - a.contributions).map((u, i) => (
          <li key={i}>{u.name} - {u.contributions}</li>
        ))}
      </ol>
    </div>
  );
};

export default Leaderboard;