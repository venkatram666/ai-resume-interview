import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
  });

  const [resumes, setResumes] = useState([]);

  const inputStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #dcdde1",
    outline: "none",
    flex: "1",
    minWidth: "220px",
    fontSize: "15px",
  };

  const addBtn = {
    background: "#3498db",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  };

  const deleteBtn = {
    background: "#e74c3c",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  };

  const loadResumes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/resumes");
      setResumes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadResumes();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addResume = async () => {
    if (!form.name || !form.email || !form.skills) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/resumes", form);

      setForm({
        name: "",
        email: "",
        skills: "",
      });

      loadResumes();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteResume = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/resumes/${id}`);
      loadResumes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "40px 20px",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "white",
          }}
        >
          <h1
            style={{
              fontSize: "42px",
              marginBottom: "10px",
            }}
          >
            AI Resume & Interview Manager
          </h1>

          <p
            style={{
              fontSize: "18px",
              opacity: 0.9,
            }}
          >
            Manage candidate resumes and interview details efficiently
          </p>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            marginBottom: "30px",
          }}
        >
          <h2
            style={{
              marginBottom: "20px",
              color: "#2c3e50",
            }}
          >
            Add Candidate Resume
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >
            <input
              type="text"
              name="name"
              placeholder="Candidate Name"
              value={form.name}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="skills"
              placeholder="Skills (React, Node.js, MongoDB)"
              value={form.skills}
              onChange={handleChange}
              style={inputStyle}
            />

            <button onClick={addResume} style={addBtn}>
              Add Resume
            </button>
          </div>
        </div>

        <h2
          style={{
            color: "white",
            marginBottom: "20px",
          }}
        >
          Candidate Records
        </h2>

        {resumes.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            }}
          >
            No resumes available
          </div>
        ) : (
          resumes.map((resume) => (
            <div
              key={resume._id}
              style={{
                background: "white",
                borderRadius: "20px",
                padding: "25px",
                marginBottom: "20px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
                transition: "0.3s",
              }}
            >
              <h2
                style={{
                  color: "#3498db",
                  marginBottom: "15px",
                }}
              >
                {resume.name}
              </h2>

              <p
                style={{
                  fontSize: "16px",
                  marginBottom: "10px",
                }}
              >
                📧 <strong>Email:</strong> {resume.email}
              </p>

              <p
                style={{
                  fontSize: "16px",
                  marginBottom: "15px",
                }}
              >
                🚀 <strong>Skills:</strong> {resume.skills}
              </p>

              <button
                onClick={() => deleteResume(resume._id)}
                style={deleteBtn}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;