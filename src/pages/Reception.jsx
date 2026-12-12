import { useEffect, useState } from "react";
import { supabase } from "../supabase";

function Reception() {
  const [reservations, setReservations] = useState([]);
  const [searchText, setSearchText] = useState("");

  // =========================
  // 予約データ読み込み（Supabase）
  // =========================
  const loadReservations = async () => {
    const { data, error } = await supabase
      .from("reservations")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("予約一覧の取得に失敗しました:", error);
      alert("予約一覧の取得に失敗しました。\n\n" + error.message);
      return;
    }
    setReservations(data || []);
  };

  useEffect(() => {
    loadReservations();
  }, []);

  // =========================
  // 受付状態を切り替え（Supabase）
  // =========================
  const toggleReception = async (reservation) => {
    const newCheckedIn = !reservation.checked_in;
    const { error } = await supabase
      .from("reservations")
      .update({ checked_in: newCheckedIn })
      .eq("id", reservation.id);
    if (error) {
      console.error("受付状態の更新に失敗しました:", error);
      alert("受付状態の更新に失敗しました。\n\n" + error.message);
      return;
    }
    setReservations((current) =>
      current.map((item) =>
        item.id === reservation.id ? { ...item, checked_in: newCheckedIn } : item
      )
    );
  };

  // =========================
  // 検索
  // =========================
  const filteredReservations =
    reservations.filter((reservation) => {
      const text =
        searchText.toLowerCase().trim();

      if (!text) {
        return true;
      }

      return (
        String(reservation.id ?? "").includes(text) ||
        reservation.name
          ?.toLowerCase()
          .includes(text) ||
        reservation.phone
          ?.toLowerCase()
          .includes(text) ||
        reservation.email
          ?.toLowerCase()
          .includes(text) ||
        reservation.seats?.some((seat) =>
          seat
            .toLowerCase()
            .includes(text)
        )
      );
    });

  // =========================
  // 件数
  // =========================
  const checkedInCount =
    reservations.filter(
      (reservation) =>
        reservation.checked_in
    ).length;

  const notCheckedInCount =
    reservations.length -
    checkedInCount;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "30px 20px 60px",
        boxSizing: "border-box",
      }}
    >
      {/* =========================
          タイトル
      ========================= */}
      <h1
        style={{
          textAlign: "center",
          fontFamily: "serif",
          letterSpacing: "5px",
          color: "#333",
          marginBottom: "10px",
        }}
      >
        当日受付
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#666",
          marginBottom: "25px",
        }}
      >
        予約番号・お名前・電話番号・座席から検索できます
      </p>

      {/* =========================
          件数表示
      ========================= */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto 25px",
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            padding: "15px 25px",
            borderRadius: "10px",
            minWidth: "120px",
            textAlign: "center",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: "#777",
            }}
          >
            全予約
          </div>

          <strong
            style={{
              fontSize: "28px",
            }}
          >
            {reservations.length}
          </strong>
          件
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "15px 25px",
            borderRadius: "10px",
            minWidth: "120px",
            textAlign: "center",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: "#777",
            }}
          >
            未受付
          </div>

          <strong
            style={{
              fontSize: "28px",
            }}
          >
            {notCheckedInCount}
          </strong>
          件
        </div>

        <div
          style={{
            backgroundColor: "#d9f2dc",
            padding: "15px 25px",
            borderRadius: "10px",
            minWidth: "120px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: "#555",
            }}
          >
            受付済み
          </div>

          <strong
            style={{
              fontSize: "28px",
              color: "#2e7d32",
            }}
          >
            {checkedInCount}
          </strong>
          件
        </div>
      </div>

      {/* =========================
          検索
      ========================= */}
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto 30px",
        }}
      >
        <input
          type="text"
          placeholder="名前・電話番号・メール・座席で検索"
          value={searchText}
          onChange={(e) =>
            setSearchText(e.target.value)
          }
          style={{
            width: "100%",
            padding: "16px",
            fontSize: "18px",
            border: "1px solid #ccc",
            borderRadius: "10px",
            boxSizing: "border-box",
            backgroundColor: "white",
            outline: "none",
          }}
        />
      </div>

      {/* =========================
          検索結果なし
      ========================= */}
      {filteredReservations.length === 0 ? (
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "12px",
            textAlign: "center",
            boxShadow:
              "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <p>
            {reservations.length === 0
              ? "現在、予約はありません。"
              : "該当する予約がありません。"}
          </p>
        </div>
      ) : (
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          {filteredReservations.map(
            (reservation) => {
              const index =
                reservations.indexOf(
                  reservation
                );

              const isCheckedIn =
                reservation.checked_in;

              return (
                <div
                  key={reservation.id}
                  style={{
                    backgroundColor: "white",
                    borderRadius: "15px",
                    padding: "25px",
                    marginBottom: "18px",
                    boxShadow:
                      "0 3px 10px rgba(0,0,0,0.12)",

                    border:
                      isCheckedIn
                        ? "3px solid #4caf50"
                        : "3px solid #ddd",
                  }}
                >
                  {/* =========================
                      予約番号・受付状態
                  ========================= */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems: "center",
                      gap: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <h2
                      style={{
                        margin: 0,
                        fontFamily: "serif",
                        color: "#333",
                      }}
                    >
                      予約 #{index + 1}
                    </h2>

                    <span
                      style={{
                        padding: "8px 15px",
                        borderRadius: "20px",
                        fontWeight: "bold",

                        backgroundColor:
                          isCheckedIn
                            ? "#d9f2dc"
                            : "#eee",

                        color:
                          isCheckedIn
                            ? "#2e7d32"
                            : "#555",
                      }}
                    >
                      {isCheckedIn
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
                        "18px 0",
                    }}
                  />

                  {/* =========================
                      名前
                  ========================= */}
                  <div
                    style={{
                      marginBottom: "15px",
                    }}
                  >
                    <div
                      style={{
                        color: "#777",
                        fontSize: "14px",
                      }}
                    >
                      お名前
                    </div>

                    <div
                      style={{
                        fontSize: "25px",
                        fontWeight: "bold",
                        color: "#222",
                      }}
                    >
                      {reservation.name ||
                        "未入力"}
                    </div>
                  </div>

                  {/* =========================
                      座席
                  ========================= */}
                  <div
                    style={{
                      marginBottom: "15px",
                    }}
                  >
                    <div
                      style={{
                        color: "#777",
                        fontSize: "14px",
                        marginBottom: "6px",
                      }}
                    >
                      座席
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      {reservation.seats?.map(
                        (seat) => (
                          <span
                            key={seat}
                            style={{
                              backgroundColor:
                                "#b9dcf5",
                              padding:
                                "8px 14px",
                              borderRadius:
                                "6px",
                              fontSize:
                                "18px",
                              fontWeight:
                                "bold",
                            }}
                          >
                            {seat}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* =========================
                      電話番号
                  ========================= */}
                  <p
                    style={{
                      margin:
                        "10px 0",
                    }}
                  >
                    <strong>
                      電話：
                    </strong>
                    {reservation.phone ||
                      "未入力"}
                  </p>

                  {/* =========================
                      メール
                  ========================= */}
                  <p
                    style={{
                      margin:
                        "10px 0",
                    }}
                  >
                    <strong>
                      メール：
                    </strong>
                    {reservation.email ||
                      "未入力"}
                  </p>

                  {/* =========================
                      受付ボタン
                  ========================= */}
                  <button
                    onClick={() =>
                      toggleReception(reservation)
                    }
                    style={{
                      width: "100%",
                      marginTop: "20px",
                      padding: "16px",
                      border: "none",
                      borderRadius: "8px",

                      backgroundColor:
                        isCheckedIn
                          ? "#777"
                          : "#333",

                      color: "white",
                      fontSize: "18px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    {isCheckedIn
                      ? "↩ 受付を取り消す"
                      : "✓ 受付する"}
                  </button>
                </div>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}

export default Reception;