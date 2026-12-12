import { useEffect, useState } from "react";
import { supabase } from "../supabase";

function SeatManagement() {
  // =========================
  // 座席一覧
  // =========================
  const frontRows = {
    A: {
      left: [5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24],
    },
    B: {
      left: [5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24],
    },
    C: {
      left: [4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25],
    },
    D: {
      left: [3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26],
    },
    E: {
      left: [3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26],
    },
    F: {
      left: [2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27],
    },
    G: {
      left: [1, 2, 3, 4, 5, 6],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },
    H: {
      left: [7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },
  };

  const backRows = {};

  "JKLMNOPQRSTUV".split("").forEach((row) => {
    backRows[row] = {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    };
  });

  // =========================
  // 使用不可座席
  // =========================
  const [unavailableSeats, setUnavailableSeats] = useState([]);

  // =========================
  // 予約済み座席
  // =========================
  const [reservedSeats, setReservedSeats] = useState([]);

  // =========================
  // 使用不可座席を取得
  // =========================
  const loadUnavailableSeats = async () => {
    const { data, error } = await supabase
      .from("unavailable_seats")
      .select("seat_id");

    if (error) {
      console.error(
        "使用不可座席の取得エラー:",
        error
      );
      return;
    }

    setUnavailableSeats(
      data.map((item) => item.seat_id)
    );
  };

  // =========================
  // 予約済み座席を取得
  // reservations テーブルを見る
  // =========================
  const loadReservedSeats = async () => {
    const { data, error } = await supabase
      .from("reservations")
      .select("seats");

    if (error) {
      console.error(
        "予約済み座席の取得エラー:",
        error
      );
      return;
    }

    // 全予約の seats を1つの配列にまとめる
    const seats = data.flatMap(
      (reservation) => {
        // JSONBの配列をそのまま取得
        if (Array.isArray(reservation.seats)) {
          return reservation.seats;
        }

        return [];
      }
    );

    // 重複を削除
    const uniqueSeats = [
      ...new Set(seats),
    ];

    console.log(
      "予約済み座席:",
      uniqueSeats
    );

    setReservedSeats(uniqueSeats);
  };

  // =========================
  // 初回読み込み
  // =========================
  useEffect(() => {
    loadUnavailableSeats();
    loadReservedSeats();
  }, []);

  // =========================
  // 使用不可座席切り替え
  // =========================
  const toggleUnavailable = async (seatId) => {
    // 予約済みなら変更不可
    if (reservedSeats.includes(seatId)) {
      alert(
        `${seatId} は予約済みのため変更できません`
      );
      return;
    }

    // =========================
    // 使用不可 → 空席
    // =========================
    if (unavailableSeats.includes(seatId)) {
      const { error } = await supabase
        .from("unavailable_seats")
        .delete()
        .eq("seat_id", seatId);

      if (error) {
        console.error(
          "使用不可解除エラー:",
          error
        );

        alert(
          "使用不可の解除に失敗しました\n\n" +
          error.message
        );

        return;
      }

      setUnavailableSeats((current) =>
        current.filter(
          (seat) => seat !== seatId
        )
      );

      return;
    }

    // =========================
    // 空席 → 使用不可
    // =========================
    const { error } = await supabase
      .from("unavailable_seats")
      .insert({
        seat_id: seatId,
      });

    if (error) {
      console.error(
        "使用不可登録エラー:",
        error
      );

      alert(
        "使用不可座席の登録に失敗しました\n\n" +
        error.message
      );

      return;
    }

    setUnavailableSeats((current) => [
      ...current,
      seatId,
    ]);
  };

  // =========================
  // 座席表示
  // =========================
  const renderSeat = (row, seat) => {
    const seatId = `${row}${seat}`;

    const isReserved =
      reservedSeats.includes(seatId);

    const isUnavailable =
      unavailableSeats.includes(seatId);

    return (
      <button
        key={seatId}
        disabled={isReserved}
        onClick={() =>
          toggleUnavailable(seatId)
        }
        title={
          isReserved
            ? "予約済み"
            : isUnavailable
            ? "使用不可"
            : "空席"
        }
        style={{
          width: "28px",
          height: "24px",
          fontSize: "12px",
          lineHeight: "24px",
          padding: 0,
          border: "none",
          borderRadius: "2px",
          boxSizing: "border-box",

          backgroundColor:
            isReserved
              ? "#e57373"
              : isUnavailable
              ? "#555"
              : "#b9dcf5",

          color:
            isReserved ||
            isUnavailable
              ? "white"
              : "#222",

          cursor:
            isReserved
              ? "not-allowed"
              : "pointer",

          fontWeight:
            isUnavailable
              ? "bold"
              : "normal",
        }}
      >
        {seat}
      </button>
    );
  };

  // =========================
  // 行表示
  // =========================
  const renderRows = (rows) => {
    return Object.entries(rows).map(
      ([row, sections]) => (
        <div
          key={row}
          style={{
            display: "grid",
            gridTemplateColumns:
              "244px 45px 358px 45px 244px",
            alignItems: "center",
            justifyContent: "center",
            columnGap: "4px",
            marginBottom: "4px",
            minWidth: "950px",
          }}
        >
          {/* 左 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(8, 28px)",
              gap: "2px",
              justifyContent: "end",
            }}
          >
            {Array.from(
              { length: 8 },
              (_, index) => {
                const emptyCount =
                  8 -
                  sections.left.length;

                const seat =
                  sections.left[
                    index - emptyCount
                  ];

                if (!seat) {
                  return (
                    <div
                      key={`empty-left-${row}-${index}`}
                      style={{
                        width: "28px",
                        height: "24px",
                      }}
                    />
                  );
                }

                return renderSeat(
                  row,
                  seat
                );
              }
            )}
          </div>

          {/* 左の行名 */}
          <div
            style={{
              width: "45px",
              fontWeight: "bold",
              fontSize: "16px",
              textAlign: "center",
              color: "#333",
              userSelect: "none",
            }}
          >
            {row}
          </div>

          {/* 中央 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(12, 28px)",
              gap: "2px",
              justifyContent: "center",
            }}
          >
            {sections.center.map(
              (seat) =>
                renderSeat(
                  row,
                  seat
                )
            )}
          </div>

          {/* 右の行名 */}
          <div
            style={{
              width: "45px",
              fontWeight: "bold",
              fontSize: "16px",
              textAlign: "center",
              color: "#333",
              userSelect: "none",
            }}
          >
            {row}
          </div>

          {/* 右 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(8, 28px)",
              gap: "2px",
              justifyContent: "start",
            }}
          >
            {sections.right.map(
              (seat) =>
                renderSeat(
                  row,
                  seat
                )
            )}
          </div>
        </div>
      )
    );
  };

  // =========================
  // 画面
  // =========================
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "30px 10px 60px",
        textAlign: "center",
        overflowX: "hidden",
      }}
    >
      <h1
        style={{
          fontFamily: "serif",
          letterSpacing: "5px",
          color: "#333",
        }}
      >
        座席管理
      </h1>

      <p
        style={{
          color: "#666",
          marginBottom: "25px",
        }}
      >
        座席をクリックすると
        「使用不可」にできます
      </p>

      {/* 凡例 */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}
      >
        <span>🟦 空席</span>
        <span>🟥 予約済み</span>
        <span>⬛ 使用不可</span>
      </div>

      {/* 舞台 */}
      <div
        style={{
          backgroundColor: "#333",
          color: "white",
          width: "min(520px, 90%)",
          maxWidth: "80%",
          margin: "0 auto 35px",
          padding: "12px",
          borderRadius:
            "0 0 30px 30px",
          letterSpacing: "8px",
          boxSizing: "border-box",
        }}
      >
        舞台
      </div>

      {/* 前方席 */}
      <h2
        style={{
          fontFamily: "serif",
          color: "#333",
        }}
      >
        前方席
      </h2>

      <div
        style={{
          width: "100%",
          overflowX: "auto",
          paddingBottom: "15px",
        }}
      >
        <div
          style={{
            width: "max-content",
            margin: "0 auto",
          }}
        >
          {renderRows(frontRows)}
        </div>
      </div>

      {/* 通路 */}
      <div
        style={{
          width: "70%",
          minWidth: "500px",
          margin: "30px auto",
          borderTop:
            "2px dashed #999",
          paddingTop: "15px",
          color: "#777",
        }}
      >
        通路
      </div>

      {/* 後方席 */}
      <h2
        style={{
          fontFamily: "serif",
          color: "#333",
        }}
      >
        後方席
      </h2>

      <div
        style={{
          width: "100%",
          overflowX: "auto",
          paddingBottom: "15px",
        }}
      >
        <div
          style={{
            width: "max-content",
            margin: "0 auto",
          }}
        >
          {renderRows(backRows)}
        </div>
      </div>

      {/* 説明 */}
      <div
        style={{
          maxWidth: "650px",
          margin: "30px auto 0",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <p>
          🟦 空席をクリック → ⬛ 使用不可
        </p>

        <p>
          ⬛ 使用不可をクリック → 🟦 空席
        </p>

        <p
          style={{
            color: "#c62828",
          }}
        >
          🟥 予約済みの座席は変更できません
        </p>
      </div>
    </div>
  );
}

export default SeatManagement;