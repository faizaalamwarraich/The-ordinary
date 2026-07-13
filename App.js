import React, { useState } from "react";
import "./App.css";

function App() {
  const [subjects, setSubjects] = useState([{ subject: "", marks: "", credits: "" }]);
  const [gpa, setGpa] = useState(null);

  const marksToGrade = (marks) => {
    if (marks >= 90) return { grade: "A", points: 4.0 };
    if (marks >= 80) return { grade: "B", points: 3.0 };
    if (marks >= 70) return { grade: "C", points: 2.0 };
    if (marks >= 60) return { grade: "D", points: 1.0 };
    return { grade: "F", points: 0.0 };
  };

  // Handle input change
  const handleChange = (index, field, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  // Add a new subject input row
  const addSubject = () => {
    setSubjects([...subjects, { subject: "", marks: "", credits: "" }]);
  };

  // Calculate GPA
  const calculateGPA = () => {
    let totalPoints = 0, totalCredits = 0;
    const updatedSubjects = subjects.map(({ subject, marks, credits }) => {
      const marksNum = parseFloat(marks);
      const creditsNum = parseFloat(credits);
      const { grade, points } = marksToGrade(marksNum);

      if (!isNaN(points) && !isNaN(creditsNum)) {
        totalPoints += points * creditsNum;
        totalCredits += creditsNum;
      }

      return { subject, marks, grade, points, credits: creditsNum };
    });

    setSubjects(updatedSubjects);
    setGpa(totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "N/A");
  };

  return (
    <div className="App">
      <h2>GPA Calculator</h2>
      {subjects.map((subject, index) => (
        <div key={index} className="subject-row">
          <input
            type="text"
            placeholder="Subject"
            value={subject.subject}
            onChange={(e) => handleChange(index, "subject", e.target.value)}
          />
          <input
            type="number"
            placeholder="Marks"
            value={subject.marks}
            onChange={(e) => handleChange(index, "marks", e.target.value)}
          />
          <input
            type="number"
            placeholder="Credits"
            value={subject.credits}
            onChange={(e) => handleChange(index, "credits", e.target.value)}
          />
        </div>
      ))}
      <button onClick={addSubject}>Add Subject</button>
      <button onClick={calculateGPA}>Calculate GPA</button>

      {gpa !== null && (
        <div>
          <h3>Your GPA: {gpa}</h3>
          <h4>Grades:</h4>
          <ul>
            {subjects.map((sub, index) => (
              <li key={index}>
                {sub.subject}: Marks {sub.marks} → Grade {sub.grade} ({sub.points} Points)
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
export default App;