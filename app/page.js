
import React from "react";

export default function Home() {
  return (
    <main style={{
      background: "#F8F3EB",
      color: "#3C3028",
      minHeight: "100vh",
      fontFamily: "Georgia, serif"
    }}>
      <div style={{
        background: "#3C3028",
        color: "#fff",
        textAlign: "center",
        padding: "12px"
      }}>
        EVERYDAY SPARKLE | A LITTLE LUXURY EVERY DAY
      </div>

      <header style={{
        padding: "28px 7%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #DED3C3"
      }}>
        <h1 style={{letterSpacing: "5px"}}>ZV PRODUCTS</h1>
        <nav>HOME　 SHOP　 ABOUT　 CONTACT</nav>
      </header>

      <section style={{
        textAlign: "center",
        padding: "100px 20px"
      }}>
        <p>DISCOVER YOUR EVERYDAY ELEGANCE</p>
        <h1 style={{
          fontSize: "clamp(38px, 7vw, 76px)",
          fontWeight: "normal"
        }}>
          Everyday Sparkle
        </h1>
        <p>Jewellery that makes every moment special.</p>
        <button style={{
          background: "#3C3028",
          color: "white",
          border: "none",
          padding: "16px 35px",
          marginTop: "25px",
          cursor: "pointer"
        }}>
          EXPLORE COLLECTION
        </button>
      </section>

      <footer style={{
        textAlign: "center",
        padding: "30px",
        borderTop: "1px solid #DED3C3"
      }}>
        © 2026 ZV PRODUCTS. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}
