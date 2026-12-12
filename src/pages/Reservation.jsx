import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Reservation() {
  const location = useLocation();
  const navigate = useNavigate();

  const seats = location.state?.seats || [];

  const [name, setName] = useState(location.state?.name || "");
  const [phone, setPhone] = useState(location.state?.phone || "");
  const [email, setEmail] = useState(location.state?.email || "");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = "お名前を入力してください";
    const digits = phone.replace(/[^0-9]/g, "");
    if (!phone.trim()) next.phone = "電話番号を入力してください";
    else if (digits.length < 10 || digits.length > 11)
      next.phone = "電話番号は10〜11桁の数字で入力してください";
    if (!email.trim()) next.email = "メールアドレスを入力してください";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "メールアドレスの形式が正しくありません";
    if (seats.length === 0) next.seats = "座席が選択されていません";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleConfirm = () => {
    if (!validate()) return;
    navigate("/confirm", {
      state: { seats, name: name.trim(), phone: phone.trim(), email: email.trim() },
    });
  };

  const inputStyle = {
    width: "300px", maxWidth: "90%", padding: "12px",
    fontSize: "16px", boxSizing: "border-box",
  };
  const errorStyle = { color: "#b00020", fontSize: "14px", margin: "6px 0 0" };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f5f0e6", padding: "30px 20px", textAlign: "center", boxSizing: "border-box" }}>
      <h1 style={{ fontFamily: "serif", letterSpacing: "5px", color: "#333" }}>予約入力</h1>

      <div style={{ backgroundColor: "white", maxWidth: "500px", margin: "30px auto", padding: "25px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <h2>選択席</h2>
        <p style={{ fontSize: "20px", fontWeight: "bold" }}>
          {seats.length > 0 ? seats.join(", ") : "座席が選択されていません"}
        </p>
        {errors.seats && <p style={errorStyle}>{errors.seats}</p>}
      </div>

      <div>
        <input placeholder="名前（必須）" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} autoComplete="name" />
        {errors.name && <p style={errorStyle}>{errors.name}</p>}
        <br /><br />
        <input placeholder="電話番号（必須）" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} autoComplete="tel" />
        {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
        <br /><br />
        <input placeholder="メール（必須）" type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} autoComplete="email" />
        {errors.email && <p style={errorStyle}>{errors.email}</p>}
        <br /><br />

        <button
          onClick={() => navigate("/hall", { state: { seats } })}
          style={{ padding: "12px 28px", fontSize: "16px", border: "1px solid #333", borderRadius: "6px", backgroundColor: "white", color: "#333", cursor: "pointer", marginRight: "12px" }}
        >
          座席に戻る
        </button>
        <button
          onClick={handleConfirm}
          disabled={seats.length === 0}
          style={{ padding: "12px 35px", fontSize: "18px", border: "none", borderRadius: "6px", backgroundColor: seats.length === 0 ? "#aaa" : "#333", color: "white", cursor: seats.length === 0 ? "not-allowed" : "pointer" }}
        >
          確認する
        </button>
      </div>
    </div>
  );
}

export default Reservation;
