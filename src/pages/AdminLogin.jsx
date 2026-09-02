import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (isLoggingIn) {
      return;
    }

    if (!email || !password) {
      alert("メールアドレスとパスワードを入力してください。");
      return;
    }

    setIsLoggingIn(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("ログインエラー:", error);

      alert(
        "ログインに失敗しました。\n\n" +
          "メールアドレスまたはパスワードを確認してください。"
      );

      setIsLoggingIn(false);
      return;
    }

    // ログイン成功
    navigate("/admin");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          backgroundColor: "white",
          padding: "35px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          boxSizing: "border-box",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontFamily: "serif",
            letterSpacing: "4px",
            color: "#333",
            marginBottom: "30px",
          }}
        >
          管理者ログイン
        </h1>

        <form onSubmit={handleLogin}>
          {/* メール */}
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "7px",
                fontWeight: "bold",
                color: "#333",
              }}
            >
              メールアドレス
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              autoComplete="username"
              style={{
                width: "100%",
                padding: "13px",
                fontSize: "16px",
                border: "1px solid #ccc",
                borderRadius: "7px",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* パスワード */}
          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "7px",
                fontWeight: "bold",
                color: "#333",
              }}
            >
              パスワード
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="パスワード"
              autoComplete="current-password"
              style={{
                width: "100%",
                padding: "13px",
                fontSize: "16px",
                border: "1px solid #ccc",
                borderRadius: "7px",
                boxSizing: "border-box",
              }}
            />
          </div>

          {/* ログイン */}
          <button
            type="submit"
            disabled={isLoggingIn}
            style={{
              width: "100%",
              padding: "13px",
              fontSize: "17px",
              border: "none",
              borderRadius: "7px",
              backgroundColor: isLoggingIn
                ? "#999"
                : "#8b0000",
              color: "white",
              cursor: isLoggingIn
                ? "not-allowed"
                : "pointer",
            }}
          >
            {isLoggingIn ? "ログイン中..." : "ログイン"}
          </button>
        </form>

        <button
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            marginTop: "12px",
            padding: "11px",
            fontSize: "15px",
            border: "1px solid #ccc",
            borderRadius: "7px",
            backgroundColor: "white",
            color: "#333",
            cursor: "pointer",
          }}
        >
          ホームへ戻る
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;