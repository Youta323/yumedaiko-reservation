import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

function Admin() {
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // 管理者UID
  const ADMIN_UID =
    "64c5ed8b-ea94-4e31-a1ee-8d860f13149a";

  // =========================
  // ログイン状態確認
  // =========================
  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSession(session);
      setLoading(false);
    };

    checkSession();

    // ログイン状態の変化を監視
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // =========================
  // ログイン
  // =========================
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

    try {
      const { data, error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) {
        console.error("ログインエラー:", error);

        alert(
          "ログインに失敗しました。\n\n" +
            error.message
        );

        setIsLoggingIn(false);
        return;
      }

      // =========================
      // 管理者UID確認
      // =========================
      if (data.user.id !== ADMIN_UID) {
        await supabase.auth.signOut();

        alert(
          "このアカウントには管理者権限がありません。"
        );

        setIsLoggingIn(false);
        return;
      }

      console.log("管理者ログイン成功");

      setSession(data.session);
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(
        "ログイン処理でエラー:",
        error
      );

      alert(
        "ログイン中にエラーが発生しました。\n\n" +
          error.message
      );
    }

    setIsLoggingIn(false);
  };

  // =========================
  // ログアウト
  // =========================
  const handleLogout = async () => {
    const { error } =
      await supabase.auth.signOut();

    if (error) {
      console.error(
        "ログアウトエラー:",
        error
      );

      alert(
        "ログアウトに失敗しました。\n\n" +
          error.message
      );

      return;
    }

    setSession(null);

    navigate("/admin");
  };

  // =========================
  // 読み込み中
  // =========================
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f5f0e6",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "20px",
        }}
      >
        認証確認中...
      </div>
    );
  }

  // =========================
  // 未ログイン
  // =========================
  if (!session) {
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
            maxWidth: "420px",
            backgroundColor: "white",
            padding: "35px",
            borderRadius: "12px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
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
            {/* メールアドレス */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "bold",
                  color: "#444",
                }}
              >
                メールアドレス
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="メールアドレス"
                autoComplete="email"
                style={{
                  width: "100%",
                  padding: "13px",
                  fontSize: "16px",
                  border:
                    "1px solid #ccc",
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
                  marginBottom: "8px",
                  fontWeight: "bold",
                  color: "#444",
                }}
              >
                パスワード
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="パスワード"
                autoComplete="current-password"
                style={{
                  width: "100%",
                  padding: "13px",
                  fontSize: "16px",
                  border:
                    "1px solid #ccc",
                  borderRadius: "7px",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* ログインボタン */}
            <button
              type="submit"
              disabled={isLoggingIn}
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "17px",
                border: "none",
                borderRadius: "7px",
                backgroundColor:
                  isLoggingIn
                    ? "#999"
                    : "#8b0000",
                color: "white",
                cursor:
                  isLoggingIn
                    ? "not-allowed"
                    : "pointer",
              }}
            >
              {isLoggingIn
                ? "ログイン中..."
                : "ログイン"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // =========================
  // 管理者以外
  // =========================
  if (session.user.id !== ADMIN_UID) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f5f0e6",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div>
          <h2>アクセス権限がありません</h2>

          <button
            onClick={handleLogout}
            style={{
              marginTop: "20px",
              padding: "12px 30px",
              border: "none",
              borderRadius: "7px",
              backgroundColor: "#333",
              color: "white",
              cursor: "pointer",
            }}
          >
            ログアウト
          </button>
        </div>
      </div>
    );
  }

  // =========================
  // 管理者メニュー
  // =========================
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "30px 20px 60px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "35px",
          borderRadius: "12px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "serif",
            letterSpacing: "5px",
            color: "#333",
          }}
        >
          自主公演 管理画面
        </h1>

        <p
          style={{
            color: "#555",
            marginBottom: "30px",
          }}
        >
          管理者としてログインしています
        </p>

        {/* 予約一覧 */}
        <div style={{ marginBottom: "15px" }}>
          <Link
            to="/admin/reservations"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "17px",
                border: "none",
                borderRadius: "7px",
                backgroundColor: "#333",
                color: "white",
                cursor: "pointer",
              }}
            >
              予約一覧
            </button>
          </Link>
        </div>

        {/* 座席管理 */}
        <div style={{ marginBottom: "15px" }}>
          <Link
            to="/admin/seats"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "17px",
                border: "none",
                borderRadius: "7px",
                backgroundColor: "#333",
                color: "white",
                cursor: "pointer",
              }}
            >
              座席管理
            </button>
          </Link>
        </div>

        {/* 受付チェック */}
        <div style={{ marginBottom: "30px" }}>
          <Link
            to="/admin/reception"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "17px",
                border: "none",
                borderRadius: "7px",
                backgroundColor: "#333",
                color: "white",
                cursor: "pointer",
              }}
            >
              受付チェック
            </button>
          </Link>
        </div>

        {/* ログアウト */}
        <button
          onClick={handleLogout}
          style={{
            padding: "11px 30px",
            fontSize: "15px",
            border: "none",
            borderRadius: "7px",
            backgroundColor: "#8b0000",
            color: "white",
            cursor: "pointer",
          }}
        >
          ログアウト
        </button>
      </div>
    </div>
  );
}

export default Admin;