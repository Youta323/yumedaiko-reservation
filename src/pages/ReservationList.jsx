import { useEffect, useState } from "react";
import { supabase } from "../supabase";

function ReservationList() {
  const [reservations, setReservations] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);

  // =========================
  // 予約データ読み込み
  // =========================
  const loadReservations = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("reservations")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error(
        "予約一覧の取得に失敗しました:",
        error
      );

      alert(
        "予約一覧の取得に失敗しました。\n\n" +
          error.message
      );

      setLoading(false);
      return;
    }

    console.log("予約一覧:", data);

    setReservations(data || []);
    setLoading(false);
  };

  // =========================
  // 初回読み込み
  // =========================
  useEffect(() => {
    loadReservations();
  }, []);

  // =========================
  // 受付済み ⇔ 未受付
  // =========================
  const checkInReservation = async (
    reservation
  ) => {
    const newCheckedIn =
      !reservation.checked_in;

    const { error } = await supabase
      .from("reservations")
      .update({
        checked_in: newCheckedIn,
      })
      .eq("id", reservation.id);

    if (error) {
      console.error(
        "受付状態の更新に失敗しました:",
        error
      );

      alert(
        "受付状態の更新に失敗しました。\n\n" +
          error.message
      );

      return;
    }

    setReservations((current) =>
      current.map((item) =>
        item.id === reservation.id
          ? {
              ...item,
              checked_in: newCheckedIn,
            }
          : item
      )
    );
  };

  // =========================
  // 予約キャンセル
  //
  // reservationsを削除
  // ↓
  // ON DELETE CASCADE
  // ↓
  // reserved_seatsも自動削除
  // =========================
  const deleteReservation = async (
    reservation
  ) => {
    if (!reservation) {
      return;
    }

    const result = window.confirm(
      "この予約をキャンセルしますか？\n\n" +
        "キャンセルすると予約情報が削除され、\n" +
        "予約されていた座席も空席に戻ります。"
    );

    if (!result) {
      return;
    }

    try {
      console.log(
        "キャンセル対象予約:",
        reservation
      );

      // reservationsを削除
      const { error } = await supabase
        .from("reservations")
        .delete()
        .eq("id", reservation.id);

      if (error) {
        console.error(
          "予約キャンセルエラー:",
          error
        );

        alert(
          "予約のキャンセルに失敗しました。\n\n" +
            error.message
        );

        return;
      }

      console.log(
        "予約削除成功:",
        reservation.id
      );

      // 画面から削除
      setReservations((current) =>
        current.filter(
          (item) =>
            item.id !== reservation.id
        )
      );

      alert(
        "予約をキャンセルしました。\n\n" +
          "座席も空席に戻りました。"
      );
    } catch (error) {
      console.error(
        "キャンセル処理でエラー:",
        error
      );

      alert(
        "キャンセル処理中にエラーが発生しました。\n\n" +
          error.message
      );
    }
  };

  // =========================
  // 日時表示
  // =========================
  const formatDate = (dateString) => {
    if (!dateString) {
      return "日時不明";
    }

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
      return "日時不明";
    }

    return date.toLocaleString("ja-JP");
  };

  // =========================
  // 検索
  // =========================
  const filteredReservations =
    reservations.filter(
      (reservation) => {
        const text =
          searchText.toLowerCase();

        const seats =
          Array.isArray(
            reservation.seats
          )
            ? reservation.seats
            : [];

        return (
          reservation.reservation_number
            ?.toLowerCase()
            .includes(text) ||
          reservation.name
            ?.toLowerCase()
            .includes(text) ||
          reservation.phone
            ?.toLowerCase()
            .includes(text) ||
          reservation.email
            ?.toLowerCase()
            .includes(text) ||
          seats.some((seat) =>
            String(seat)
              .toLowerCase()
              .includes(text)
          )
        );
      }
    );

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
        予約情報を読み込んでいます...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "30px 20px 60px",
        boxSizing: "border-box",
      }}
    >
      {/* タイトル */}
      <h1
        style={{
          textAlign: "center",
          fontFamily: "serif",
          letterSpacing: "5px",
          color: "#333",
          marginBottom: "10px",
        }}
      >
        予約一覧
      </h1>

      {/* 件数 */}
      <p
        style={{
          textAlign: "center",
          fontSize: "18px",
          color: "#555",
        }}
      >
        現在の予約件数：
        <strong>
          {" "}
          {reservations.length}{" "}
        </strong>
        件
      </p>

      {/* 更新ボタン */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <button
          onClick={loadReservations}
          style={{
            padding: "9px 20px",
            border: "none",
            borderRadius: "7px",
            backgroundColor: "#333",
            color: "white",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          🔄 予約情報を更新
        </button>
      </div>

      {/* 検索 */}
      <div
        style={{
          maxWidth: "600px",
          margin: "25px auto",
        }}
      >
        <input
          type="text"
          placeholder="予約番号・名前・電話番号・メール・座席で検索"
          value={searchText}
          onChange={(e) =>
            setSearchText(e.target.value)
          }
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "16px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            boxSizing: "border-box",
            backgroundColor: "white",
          }}
        />
      </div>

      {/* 予約なし */}
      {filteredReservations.length ===
      0 ? (
        <div
          style={{
            maxWidth: "600px",
            margin: "30px auto",
            backgroundColor: "white",
            padding: "35px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p>
            {reservations.length ===
            0
              ? "予約はありません"
              : "検索結果がありません"}
          </p>
        </div>
      ) : (
        <div
          style={{
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          {filteredReservations.map(
            (reservation) => {
              const seats =
                Array.isArray(
                  reservation.seats
                )
                  ? reservation.seats
                  : [];

              return (
                <div
                  key={reservation.id}
                  style={{
                    backgroundColor: "white",
                    borderRadius: "12px",
                    padding: "25px",
                    marginBottom: "20px",
                    boxShadow:
                      "0 2px 8px rgba(0,0,0,0.1)",
                    borderLeft:
                      reservation.checked_in
                        ? "6px solid #4caf50"
                        : "6px solid #999",
                  }}
                >
                  {/* =========================
                      予約番号・状態
                  ========================= */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <h2
                      style={{
                        margin: 0,
                        color: "#333",
                      }}
                    >
                      予約番号：
                      {reservation.reservation_number ||
                        "未発行"}
                    </h2>

                    <span
                      style={{
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontWeight: "bold",
                        backgroundColor:
                          reservation.checked_in
                            ? "#d9f2dc"
                            : "#eee",
                        color:
                          reservation.checked_in
                            ? "#2e7d32"
                            : "#555",
                      }}
                    >
                      {reservation.checked_in
                        ? "✅ 受付済み"
                        : "未受付"}
                    </span>
                  </div>

                  <hr
                    style={{
                      border: "none",
                      borderTop:
                        "1px solid #ddd",
                      margin:
                        "15px 0 20px",
                    }}
                  />

                  {/* 座席 */}
                  <p>
                    <strong>
                      座席
                    </strong>
                  </p>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "20px",
                    }}
                  >
                    {seats.map((seat) => (
                      <span
                        key={seat}
                        style={{
                          backgroundColor:
                            "#b9dcf5",
                          padding:
                            "7px 13px",
                          borderRadius: "5px",
                          fontWeight: "bold",
                        }}
                      >
                        {seat}
                      </span>
                    ))}
                  </div>

                  {/* お客様情報 */}
                  <p>
                    <strong>
                      名前：
                    </strong>
                    {reservation.name ||
                      "未入力"}
                  </p>

                  <p>
                    <strong>
                      電話番号：
                    </strong>
                    {reservation.phone ||
                      "未入力"}
                  </p>

                  <p>
                    <strong>
                      メール：
                    </strong>
                    {reservation.email ||
                      "未入力"}
                  </p>

                  <p>
                    <strong>
                      予約日時：
                    </strong>
                    {formatDate(
                      reservation.created_at
                    )}
                  </p>

                  {/* ボタン */}
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      flexWrap: "wrap",
                      marginTop: "25px",
                    }}
                  >
                    {/* 受付切り替え */}
                    <button
                      onClick={() =>
                        checkInReservation(
                          reservation
                        )
                      }
                      style={{
                        padding:
                          "11px 20px",
                        border: "none",
                        borderRadius:
                          "7px",
                        backgroundColor:
                          reservation.checked_in
                            ? "#777"
                            : "#333",
                        color: "white",
                        cursor: "pointer",
                        fontSize: "15px",
                      }}
                    >
                      {reservation.checked_in
                        ? "↩ 受付を取り消す"
                        : "受付済みにする"}
                    </button>

                    {/* キャンセル */}
                    <button
                      onClick={() =>
                        deleteReservation(
                          reservation
                        )
                      }
                      style={{
                        padding:
                          "11px 20px",
                        border: "none",
                        borderRadius:
                          "7px",
                        backgroundColor:
                          "#c62828",
                        color: "white",
                        cursor: "pointer",
                        fontSize: "15px",
                      }}
                    >
                      予約をキャンセル
                    </button>
                  </div>
                </div>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}

export default ReservationList;