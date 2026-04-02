import React, { useState, useEffect } from "react";

const SkillList = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("");
  const [year, setYear] = useState("");
  const [level, setLevel] = useState("");

  useEffect(() => {
    setData([
      { id: 1, name: "Rahul", skills: "Python", dept: "CSE", year: "3", level: "Beginner" },
      { id: 2, name: "Harini", skills: "MERN", dept: "IT", year: "2", level: "Intermediate" },
      { id: 3, name: "Praneel", skills: "React", dept: "CSE", year: "3", level: "Advanced" },
    ]);
  }, []);

  const filtered = data.filter((item) =>
    item.skills.toLowerCase().includes(search.toLowerCase()) &&
    (dept === "" || item.dept === dept) &&
    (year === "" || item.year === year) &&
    (level === "" || item.level === level)
  );

  return (
    <div>
      <h2>Skill Listings</h2>

      <input placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

      <select onChange={(e) => setDept(e.target.value)}>
        <option value="">Dept</option>
        <option value="CSE">CSE</option>
        <option value="IT">IT</option>
      </select>

      <select onChange={(e) => setYear(e.target.value)}>
        <option value="">Year</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>

      <select onChange={(e) => setLevel(e.target.value)}>
        <option value="">Level</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>

      {filtered.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.skills}</p>
          <p>{item.dept} | Year {item.year} | {item.level}</p>
        </div>
      ))}
    </div>
  );
};

export default SkillList;