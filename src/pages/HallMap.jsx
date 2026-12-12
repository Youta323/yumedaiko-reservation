import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../supabase";

function HallMap() {
  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // 選択中の座席
  // =========================
  const [selectedSeats, setSelectedSeats] = useState(() => {
    if (Array.isArray(location.state?.seats)) return location.state.seats;
    try {
      return JSON.parse(sessionStorage.getItem("selectedSeats")) || [];
    } catch {
      return [];
    }
  });
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    sessionStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
  }, [selectedSeats]);

  // =========================
  // 予約済み座席
  // reservations.seats から取得
  // =========================
  const [reservedSeats, setReservedSeats] = useState([]);

  // =========================
  // 使用不可座席
  // =========================
  const [unavailableSeats, setUnavailableSeats] =
    useState([]);

  // =========================
  // 座席データ
  // =========================
  const rows = {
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

    J: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    K: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    L: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    M: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    N: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    O: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    P: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    Q: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    R: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    S: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    T: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    U: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },

    V: {
      left: [1, 2, 3, 4, 5, 6, 7, 8],
      center: [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      right: [21, 22, 23, 24, 25, 26, 27, 28],
    },
  };

  // =====================================================
  // 予約状況を取得
  //
  // ★重要
  // reserved_seats は見ない
  // reservations.seats を直接見る
  // =====================================================
  const loadReservedSeats = async () => {
    const { data, error } = await supabase
      .from("reservations")
      .select("id, seats");

    if (error) {
      console.error(
        "予約情報の取得に失敗しました:",
        error
      );
      return;
    }

    // reservations に存在する予約の座席だけを取得
    const seats = (data || []).flatMap(
      (reservation) => {
        if (!Array.isArray(reservation.seats)) {
          return [];
        }

        return reservation.seats;
      }
    );

    const uniqueSeats = [
      ...new Set(seats),
    ];

    console.log(
      "現在予約されている座席:",
      uniqueSeats
    );

    setReservedSeats(uniqueSeats);

    // キャンセルされた予約などで
    // 選択中の座席が予約済みになった場合は解除
    setSelectedSeats((current) =>
      current.filter(
        (seat) =>
          !uniqueSeats.includes(seat)
      )
    );
  };

  // =====================================================
  // 使用不可座席を取得
  // =====================================================
  const loadUnavailableSeats = async () => {
    const {
      data,
      error,
    } = await supabase
      .from("unavailable_seats")
      .select("seat_id");

    if (error) {
      console.error(
        "使用不可座席の取得に失敗しました:",
        error
      );
      return;
    }

    const seats = (data || []).map(
      (item) => item.seat_id
    );

    setUnavailableSeats(seats);
  };

  // =====================================================
  // 座席情報を取得
  // =====================================================
  const loadSeatStatus = async () => {
    await Promise.all([
      loadReservedSeats(),
      loadUnavailableSeats(),
    ]);
  };

  // =====================================================
  // 初回読み込み
  // + 5秒ごとに更新
  // =====================================================
  useEffect(() => {
    loadSeatStatus();

    const interval = setInterval(() => {
      loadSeatStatus();
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // =====================================================
  // 座席クリック
  // =====================================================
  const handleSeatClick = (seatId) => {
    if (reservedSeats.includes(seatId)) {
      return;
    }

    if (unavailableSeats.includes(seatId)) {
      return;
    }

    setSelectedSeats((current) => {
      if (current.includes(seatId)) {
        return current.filter(
          (seat) => seat !== seatId
        );
      }

      return [
        ...current,
        seatId,
      ];
    });
  };

  // =====================================================
  // 座席表示
  // =====================================================
  const renderSeat = (row, number) => {
    const seatId = `${row}${number}`;

    const isSelected =
      selectedSeats.includes(seatId);

    const isReserved =
      reservedSeats.includes(seatId);

    const isUnavailable =
      unavailableSeats.includes(seatId);

    return (
      <button
        key={seatId}
        onClick={() =>
          handleSeatClick(seatId)
        }
        disabled={
          isReserved ||
          isUnavailable
        }
        style={{
          width: "100%",
          aspectRatio: "1.15 / 1",
          padding: 0,
          border: "none",
          borderRadius: "3px",

          fontSize:
            "clamp(8px, 2.2vw, 13px)",

          fontWeight:
            isSelected ||
            isUnavailable
              ? "bold"
              : "normal",

          backgroundColor:
            isReserved
              ? "#e57373"
              : isUnavailable
              ? "#555"
              : isSelected
              ? "#66bb6a"
              : "#b9dcf5",

          color:
            isReserved ||
            isUnavailable
              ? "white"
              : "#222",

          cursor:
            isReserved ||
            isUnavailable
              ? "not-allowed"
              : "pointer",

          boxShadow:
            isSelected
              ? "0 0 0 2px #2e7d32"
              : "none",

          boxSizing: "border-box",
          touchAction: "manipulation",
        }}
      >
        {number}
      </button>
    );
  };

  // =====================================================
  // 1列
  // =====================================================
  const renderRow = (row, sections) => {
    return (
      <div
        key={row}
        style={{
          display: "grid",

          gridTemplateColumns:
            "minmax(0, 8fr) 14px minmax(0, 12fr) 14px minmax(0, 8fr)",

          gap: "2px",
          alignItems: "center",
          width: "100%",

          marginBottom:
            "clamp(3px, 0.6vw, 5px)",
        }}
      >
        {/* 左 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(8, minmax(0, 1fr))",
            gap: "2px",
            alignItems: "center",
            minWidth: 0,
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
                      width: "100%",
                      aspectRatio:
                        "1.15 / 1",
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

        {/* 左アルファベット */}
        <div
          style={{
            fontWeight: "bold",
            fontSize:
              "clamp(10px, 2.5vw, 15px)",
            color: "#333",
            textAlign: "center",
            lineHeight: "1",
          }}
        >
          {row}
        </div>

        {/* 中央 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(12, minmax(0, 1fr))",
            gap: "2px",
            minWidth: 0,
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

        {/* 右アルファベット */}
        <div
          style={{
            fontWeight: "bold",
            fontSize:
              "clamp(10px, 2.5vw, 15px)",
            color: "#333",
            textAlign: "center",
            lineHeight: "1",
          }}
        >
          {row}
        </div>

        {/* 右 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(8, minmax(0, 1fr))",
            gap: "2px",
            alignItems: "center",
            minWidth: 0,
          }}
        >
          {Array.from(
            { length: 8 },
            (_, index) => {
              const seat =
                sections.right[index];

              if (!seat) {
                return (
                  <div
                    key={`empty-right-${row}-${index}`}
                    style={{
                      width: "100%",
                      aspectRatio:
                        "1.15 / 1",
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
      </div>
    );
  };

  // =====================================================
  // 予約画面へ
  // =====================================================
  const goToReservation = () => {
    if (selectedSeats.length === 0) {
      return;
    }

    navigate("/reservation", {
      state: {
        seats: selectedSeats,
      },
    });
  };

  // =====================================================
  // 画面
  // =====================================================
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#f5f0e6",
        padding: "12px 5px 35px",
        boxSizing: "border-box",
        textAlign: "center",
        overflowX: "hidden",
      }}
    >
      {/* タイトル */}
      <h1
        style={{
          fontFamily: "serif",
          fontSize:
            "clamp(21px, 6vw, 34px)",
          letterSpacing:
            "clamp(2px, 1vw, 5px)",
          color: "#333",
          margin:
            "5px 0 7px",
        }}
      >
        印西市文化ホール
      </h1>

      <p
        style={{
          color: "#555",
          fontSize:
            "clamp(12px, 3vw, 16px)",
          margin:
            "0 0 12px",
        }}
      >
        座席を選択してください
      </p>

      {/* 凡例 */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap:
            "clamp(7px, 2.5vw, 18px)",
          marginBottom: "13px",
          flexWrap: "wrap",
          fontSize:
            "clamp(10px, 2.8vw, 14px)",
        }}
      >
        <span>🟦 空席</span>
        <span>🟩 選択中</span>
        <span>🟥 予約済み</span>
        <span>⬛ 使用不可</span>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <button
          onClick={() => setZoomed((z) => !z)}
          style={{ padding: "8px 20px", fontSize: "14px", borderRadius: "20px", border: "1px solid #333", backgroundColor: "white", cursor: "pointer" }}
        >
          {zoomed ? "全体表示に戻す" : "座席表を拡大する（スマホ向け）"}
        </button>
        {zoomed && (
          <p style={{ color: "#555", fontSize: "13px", margin: "8px 0 0" }}>
            横にスクロールして座席を選べます
          </p>
        )}
      </div>

      {/* 舞台 */}
      <div
        style={{
          width: "55%",
          maxWidth: "500px",
          minWidth: "170px",
          margin:
            "0 auto 17px",
          padding: "7px 5px",
          backgroundColor: "#333",
          color: "white",
          borderRadius:
            "0 0 22px 22px",
          letterSpacing:
            "clamp(3px, 1.2vw, 7px)",
          fontSize:
            "clamp(12px, 3vw, 18px)",
          boxSizing: "border-box",
        }}
      >
        舞台
      </div>

      <div style={{ overflowX: zoomed ? "auto" : "visible", width: "100%", WebkitOverflowScrolling: "touch" }}>
      {/* 前方 A〜H */}
      <div
        style={{
          width: "100%",
          maxWidth: zoomed ? "none" : "950px",
          minWidth: zoomed ? "760px" : "auto",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        {Object.entries(rows)
          .filter(([row]) =>
            "ABCDEFGH".includes(row)
          )
          .map(([row, sections]) =>
            renderRow(
              row,
              sections
            )
          )}
      </div>

      {/* 通路 */}
      <div
        style={{
          width: "100%",
          maxWidth: zoomed ? "none" : "950px",
          minWidth: zoomed ? "760px" : "auto",
          margin: "10px auto",
          padding: "0 2px",
          boxSizing: "border-box",
          textAlign: "center",
          color: "#777",
          fontSize:
            "clamp(11px, 3vw, 15px)",
        }}
      >
        <div
          style={{
            width: "100%",
            borderTop:
              "2px dashed #999",
            paddingTop: "4px",
            boxSizing: "border-box",
          }}
        >
          通路
        </div>
      </div>

      {/* 後方 J〜V */}
      <div
        style={{
          width: "100%",
          maxWidth: zoomed ? "none" : "950px",
          minWidth: zoomed ? "760px" : "auto",
          margin: "0 auto",
          boxSizing: "border-box",
        }}
      >
        {Object.entries(rows)
          .filter(([row]) =>
            "JKLMNOPQRSTUV".includes(row)
          )
          .map(([row, sections]) =>
            renderRow(
              row,
              sections
            )
          )}
      </div>

      </div>

      {/* 選択中 */}
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          margin:
            "18px auto 0",
          padding: "14px",
          backgroundColor: "white",
          borderRadius: "10px",
          boxShadow:
            "0 2px 8px rgba(0,0,0,0.1)",
          boxSizing: "border-box",
        }}
      >
        <h3
          style={{
            margin:
              "0 0 7px",
            fontSize:
              "clamp(15px, 4vw, 20px)",
          }}
        >
          選択中の座席
        </h3>

        {selectedSeats.length === 0 ? (
          <p
            style={{
              color: "#777",
              fontSize:
                "clamp(12px, 3vw, 16px)",
            }}
          >
            座席を選択してください
          </p>
        ) : (
          <p
            style={{
              fontSize:
                "clamp(14px, 4vw, 20px)",
              fontWeight: "bold",
              wordBreak: "break-word",
              margin: "7px 0",
            }}
          >
            {selectedSeats.join(", ")}
          </p>
        )}

        {/* 予約ボタン */}
        <button
          onClick={goToReservation}
          disabled={
            selectedSeats.length === 0
          }
          style={{
            marginTop: "5px",
            padding: "10px 30px",
            fontSize:
              "clamp(14px, 4vw, 18px)",
            border: "none",
            borderRadius: "6px",
            backgroundColor:
              selectedSeats.length === 0
                ? "#ccc"
                : "#333",
            color: "white",
            cursor:
              selectedSeats.length === 0
                ? "not-allowed"
                : "pointer",
            touchAction:
              "manipulation",
          }}
        >
          予約する
        </button>
      </div>
    </div>
  );
}

export default HallMap;