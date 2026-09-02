import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../supabase";

function AdminRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      // ログインしているユーザーのUID
      const userId = session.user.id;

      // 管理者UID
      const ADMIN_UID =
        "64c5ed8b-ea94-4e31-a1ee-8d860f13149a";

      setIsAdmin(userId === ADMIN_UID);
      setLoading(false);
    };

    checkAdmin();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f5f0e6",
          fontSize: "20px",
        }}
      >
        認証確認中...
      </div>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

export default AdminRoute;