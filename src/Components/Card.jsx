import React from "react";

const Card = () => {
  return (
    <div
      style={{
        maxWidth: 600,
        margin: "40px auto",
        textAlign: "center",
        fontFamily: "Arial",
      }} className="w-full max-w-md mx-auto bg-white shadow-2xl px-6 py-10 sm:px-12 sm:py-10 rounded-2xl transition-all duration-300"
    >
      <h2>Your Certificate is Ready!</h2>
      <p>Congratulations! You’ve successfully completed the quiz.</p>

      <a
        href="https://www.updats.in/certificate.pdf"
        target="_blank"
        rel="noreferrer"
      >
        <button
          style={{
            padding: "10px 20px",
            margin: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: 5,
          }}
        >
          View Certificate
        </button>
      </a>

      <h4>Share Your Achievement</h4>
      <p>
        Watch this short video on how to post your certificate on social media
      </p>
      <a
        href="https://www.updats.in/how-to-post-video"
        target="_blank"
        rel="noreferrer"
      >
        <button
          style={{
            padding: "10px 20px",
            margin: "10px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: 5,
          }}
        >
          Watch Now
        </button>
      </a>

      <p>Then, share your achievement with hashtags:</p>
      <p>#upDateEducation #WorkshopSuccess #SkillBuilding</p>

      <div style={{ marginTop: 20 }}>
        <p>Share on:</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>

      <footer style={{ marginTop: 40 }}>
        <p>Follow Our Social Media Pages</p>
        <a href="https://www.updats.in" target="_blank" rel="noreferrer">
          www.updats.in
        </a>
      </footer>
    </div>
  );
};

export default Card;
