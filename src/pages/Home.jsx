import { Link } from "react-router-dom";
import bgImage from "../assets/image.png";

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