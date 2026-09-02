import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Reservation() {
  const location = useLocation();
  const navigate = useNavigate();

  const seats = location.state?.seats || [];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleConfirm = () => {
    navigate("/confirm", {
      state: {
        seats: seats,
        name: name,
        phone: phone,
        email: email,
      },
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "30px 20px",
        textAlign: "center",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          fontFamily: "serif",
          letterSpacing: "5px",
          color: "#333",
        }}
      >
        予約入力
      </h1>

      <div
        style={{
          backgroundColor: "white",
          maxWidth: "500px",
          margin: "30px auto",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>選択席</h2>

        <p
          style={{
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          {seats.length > 0
            ? seats.join(", ")
            : "座席が選択されていません"}
        </p>
      </div>

      <input
        placeholder="名前"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "300px",
          maxWidth: "90%",
          padding: "12px",
          fontSize: "16px",
          boxSizing: "border-box",
        }}
      />

      <br />
      <br />

      <input
        placeholder="電話番号"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{
          width: "300px",
          maxWidth: "90%",
          padding: "12px",
          fontSize: "16px",
          boxSizing: "border-box",
        }}
      />

      <br />
      <br />

      <input
        placeholder="メール"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "300px",
          maxWidth: "90%",
          padding: "12px",
          fontSize: "16px",
          boxSizing: "border-box",
        }}
      />

      <br />
      <br />

      <button
        onClick={handleConfirm}
        disabled={seats.length === 0}
        style={{
          padding: "12px 35px",
          fontSize: "18px",
          border: "none",
          borderRadius: "6px",
          backgroundColor:
            seats.length === 0 ? "#aaa" : "#333",
          color: "white",
          cursor:
            seats.length === 0 ? "not-allowed" : "pointer",
        }}
      >
        確認する
      </button>
    </div>
  );
}

export default Reservation;