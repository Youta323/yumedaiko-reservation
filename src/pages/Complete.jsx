import { useLocation, useNavigate } from "react-router-dom";

function Complete() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    seats = [],
    name = "",
    phone = "",
    email = "",
    reservation_number = "",
  } = location.state || {};

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "40px 20px",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "35px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        {/* タイトル */}
        <h1
          style={{
            fontFamily: "serif",
            letterSpacing: "5px",
            color: "#333",
          }}
        >
          予約完了
        </h1>

        <p
          style={{
            fontSize: "18px",
            margin: "25px 0",
          }}
        >
          ご予約ありがとうございます。
        </p>

        <hr />

        {/* =========================
            予約番号
        ========================= */}
        <div
          style={{
            marginTop: "25px",
            padding: "20px",
            backgroundColor: "#fff8e1",
            border: "2px solid #d4a017",
            borderRadius: "10px",
          }}
        >
          <p
            style={{
              margin: "0 0 8px",
              fontSize: "16px",
              fontWeight: "bold",
              color: "#555",
            }}
          >
            予約番号
          </p>

          <p
            style={{
              margin: "0",
              fontSize: "30px",
              fontWeight: "bold",
              letterSpacing: "3px",
              color: "#8b0000",
            }}
          >
            {reservation_number || "予約番号なし"}
          </p>

          <p
            style={{
              margin: "15px 0 0",
              fontSize: "14px",
              lineHeight: "1.7",
              color: "#555",
            }}
          >
            この予約番号は当日の受付で必要です。
            <br />
            この画面をスクリーンショットするか、
            <br />
            予約番号をメモしておいてください。
            <br />
            <strong>当日の受付で予約番号をご提示ください。</strong>
          </p>
        </div>

        {/* =========================
            お客様情報
        ========================= */}

        <h2 style={{ marginTop: "30px" }}>
          お名前
        </h2>
        <p>{name || "未入力"}</p>

        <h2>座席</h2>
        <p
          style={{
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          {seats.length > 0
            ? seats.join(", ")
            : "座席情報なし"}
        </p>

        <h2>電話番号</h2>
        <p>{phone || "未入力"}</p>

        <h2>メール</h2>
        <p>{email || "未入力"}</p>

        {/* =========================
            ホームへ
        ========================= */}
        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "25px",
            padding: "12px 35px",
            fontSize: "16px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "#333",
            color: "white",
            cursor: "pointer",
          }}
        >
          ホームへ戻る
        </button>
      </div>
    </div>
  );
}

export default Complete;