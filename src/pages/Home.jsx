import { Link } from "react-router-dom";
import bgImage from "../assets/image.png";

// 公演情報：決まったらここに入力してください（空の項目は表示されません）
const PERFORMANCE_DATE = ""; // 例: "2027年○月○日（○）"
const PERFORMANCE_TIME = ""; // 例: "開場 13:00 / 開演 14:00"
const TICKET_PRICE = ""; // 例: "無料" / "一般 1,000円"
const CONTACT = ""; // 問い合わせ先

function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >

      <div
        style={{
          backgroundColor: "rgba(0,0,0,0.55)",
          color: "white",
          padding: "45px 35px",
          borderRadius: "15px",
          textAlign: "center",
          maxWidth: "400px",
          width: "100%",
          boxShadow: "0 0 20px rgba(0,0,0,0.5)",
        }}
      >

        <h1
          style={{
            fontFamily: "serif",
            fontSize: "38px",
            letterSpacing: "8px",
            marginBottom: "10px",
          }}
        >
          印西ゆめ太鼓
        </h1>


        <h2
          style={{
            fontFamily: "serif",
            fontWeight: "normal",
            letterSpacing: "5px",
          }}
        >
          自主公演
        </h2>


        <div
          style={{
            width:"80%",
            margin:"25px auto",
            borderTop:"1px solid #d4af37",
          }}
        />


        <p
          style={{
            fontSize:"18px",
            letterSpacing:"3px",
          }}
        >
          印西市文化ホール
        </p>


        {(PERFORMANCE_DATE || PERFORMANCE_TIME || TICKET_PRICE || CONTACT) && (
          <div style={{ marginTop: "20px", fontSize: "15px", lineHeight: "1.9" }}>
            {PERFORMANCE_DATE && <div>{PERFORMANCE_DATE}</div>}
            {PERFORMANCE_TIME && <div>{PERFORMANCE_TIME}</div>}
            {TICKET_PRICE && <div>料金：{TICKET_PRICE}</div>}
            {CONTACT && <div>お問い合わせ：{CONTACT}</div>}
          </div>
        )}

        <Link to="/hall">
          <button
            style={{
              marginTop:"35px",
              padding:"16px 45px",
              fontSize:"18px",
              borderRadius:"30px",
              border:"1px solid #d4af37",
              backgroundColor:"#8b0000",
              color:"white",
              cursor:"pointer",
              letterSpacing:"3px",
            }}
          >
            座席を予約する
          </button>
        </Link>


      </div>

    </div>
  );
}

export default Home;