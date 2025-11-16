import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/home");
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
   
      color: "#333",
      textAlign: "center",
      fontFamily: "'Poppins', sans-serif",
      padding: "30px",
    },
    card: {
      backgroundColor: "#fff",
      borderRadius: "20px",
      padding: "60px 80px",
      boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
      maxWidth: "600px",
      width: "90%",
      border: "1px solid #eee",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    title: {
      fontSize: "2.3rem",
      fontWeight: "700",
      marginBottom: "15px",
      color: "#222",
    },
    subtitle: {
      fontSize: "1.1rem",
      marginBottom: "40px",
      color: "#555",
    },
    button: {
      backgroundColor: "#007BFF",
      color: "#fff",
      border: "none",
      padding: "14px 40px",
      borderRadius: "40px",
      cursor: "pointer",
      fontSize: "1.1rem",
      fontWeight: "600",
      transition: "all 0.3s ease",
      boxShadow: "0 4px 12px rgba(0, 123, 255, 0.3)",
    },
    buttonHover: {
      backgroundColor: "#0056b3",
      transform: "scale(1.05)",
      boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
    },
  };

  const [hover, setHover] = React.useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {token ? (
          <>
            <h2 style={styles.title}>Welcome 🎉</h2>
            <p style={styles.subtitle}>You are successfully logged in.</p>
            <button
              style={hover ? { ...styles.button, ...styles.buttonHover } : styles.button}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              onClick={handleGetStarted}
            >
              Get Started
            </button>
          </>
        ) : (
          <>
            <h2 style={styles.title}>Access Denied 🚫</h2>
            <p style={styles.subtitle}>Please log in to access your dashboard.</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
