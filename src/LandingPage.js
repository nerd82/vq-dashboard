import React from "react";

function LandingPage({ goToLogin }) {
  return (
    <div
      style={{
        fontFamily: "Arial",
        backgroundColor: "#000814",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {/* NAVBAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          borderBottom: "1px solid #001d3d",
        }}
      >
        <h2 style={{ color: "#00A8FF" }}>VQ Video AI</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          <span style={{ cursor: "pointer" }}>Features</span>
          <span style={{ cursor: "pointer" }}>Pricing</span>

          <button
            onClick={goToLogin}
            style={{
              background: "transparent",
              color: "white",
              border: "1px solid white",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Login
          </button>

          <button
            onClick={goToLogin}
            style={{
              backgroundColor: "#00A8FF",
              color: "white",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </div>
      </div>

      {/* HERO */}
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            color: "#00A8FF",
          }}
        >
          Create AI Videos in Seconds
        </h1>

        <p
          style={{
            fontSize: "20px",
            marginTop: "20px",
          }}
        >
          Generate scripts, voiceovers and videos automatically
        </p>

        <button
          onClick={goToLogin}
          style={{
            marginTop: "30px",
            backgroundColor: "#00A8FF",
            color: "white",
            padding: "15px 30px",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Start Creating
        </button>
      </div>

      {/* PRICING */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          padding: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* FREE */}
        <div
          style={{
            backgroundColor: "#001d3d",
            padding: "30px",
            borderRadius: "10px",
            width: "260px",
          }}
        >
          <h3>Free</h3>
          <h2>$0 / mo</h2>

          <p>Limited credits</p>
          <p>Basic video generation</p>

          <button
            onClick={goToLogin}
            style={{
              marginTop: "20px",
              backgroundColor: "#00A8FF",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "6px",
              width: "100%",
              cursor: "pointer",
            }}
          >
            Get Started
          </button>
        </div>

        {/* PLUS */}
        <div
          style={{
            backgroundColor: "#001d3d",
            padding: "30px",
            borderRadius: "10px",
            width: "260px",
            border: "2px solid #00A8FF",
          }}
        >
          <h3>Plus</h3>
          <h2>$25 / mo</h2>

          <p>Unlimited videos</p>
          <p>HD export</p>

          <button
            onClick={goToLogin}
            style={{
              marginTop: "20px",
              backgroundColor: "#00A8FF",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "6px",
              width: "100%",
              cursor: "pointer",
            }}
          >
            Choose Plan
          </button>
        </div>

        {/* MAX */}
        <div
          style={{
            backgroundColor: "#001d3d",
            padding: "30px",
            borderRadius: "10px",
            width: "260px",
          }}
        >
          <h3>Max</h3>
          <h2>$60 / mo</h2>

          <p>Team access</p>
          <p>Priority support</p>

          <button
            onClick={goToLogin}
            style={{
              marginTop: "20px",
              backgroundColor: "#00A8FF",
              color: "white",
              border: "none",
              padding: "10px",
              borderRadius: "6px",
              width: "100%",
              cursor: "pointer",
            }}
          >
            Contact Sales
          </button>
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          borderTop: "1px solid #001d3d",
        }}
      >
        © 2026 VQ Video AI — All rights reserved
      </div>
    </div>
  );
}

export default LandingPage;