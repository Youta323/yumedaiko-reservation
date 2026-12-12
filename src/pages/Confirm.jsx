import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "../supabase";

function Confirm() {
  const location = useLocation();
  const navigate = useNavigate();

  const seats = location.state?.seats || [];
  const name = location.state?.name || "";
  const phone = location.state?.phone || "";
  const email = location.state?.email || "";

  const [isSaving, setIsSaving] = useState(false);

  // =========================
  // 予約確定
  // =========================
  const isValid =
    seats.length > 0 &&
    name.trim() !== "" &&
    phone.replace(/[^0-9]/g, "").length >= 10 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleConfirm = async () => {
    if (!isValid) {
      alert("入力内容に不足があります。予約入力画面に戻って確認してください。");
      return;
    }

    if (isSaving) {
      return;
    }

    setIsSaving(true);

    try {
      console.log("予約確定");
      console.log("座席:", seats);
      console.log("名前:", name);

      // =====================================
      // ① 現在予約されている座席を確認
      // =====================================
      const {
        data: reservedData,
        error: reservedError,
      } = await supabase
        .from("reserved_seats")
        .select("seat_id");

      if (reservedError) {
        console.error(
          "予約済み座席の取得エラー:",
          reservedError
        );

        alert(
          "予約状況の確認に失敗しました。\n\n" +
            reservedError.message
        );

        setIsSaving(false);
        return;
      }

      // =====================================
      // ② 予約済み座席を配列にする
      // =====================================
      const reservedSeats =
        reservedData?.map(
          (item) => item.seat_id
        ) || [];

      console.log(
        "現在の予約済み座席:",
        reservedSeats
      );

      // =====================================
      // ③ 重複チェック
      // =====================================
      const alreadyReserved =
        seats.filter((seat) =>
          reservedSeats.includes(seat)
        );

      if (alreadyReserved.length > 0) {
        alert(
          "申し訳ありません。\n\n" +
            alreadyReserved.join(", ") +
            " はすでに予約されています。"
        );

        setIsSaving(false);
        return;
      }

      // =====================================
      // ④ reservations に予約情報を登録
      // =====================================
      const {
        data: reservation,
        error: reservationError,
      } = await supabase
        .from("reservations")
        .insert({
          seats: seats,
          name: name,
          phone: phone,
          email: email,
          checked_in: false,
        })
        .select("id, seats")
        .single();

      if (reservationError) {
        console.error(
          "予約登録エラー:",
          reservationError
        );

        alert(
          "予約の登録に失敗しました。\n\n" +
            reservationError.message
        );

        setIsSaving(false);
        return;
      }

      console.log(
        "reservations登録成功:",
        reservation
      );

      // =====================================
      // 予約番号
      //
      // reservations.id を予約番号として使用
      // =====================================
      const reservation_number =
        reservation.id;

      console.log(
        "予約番号:",
        reservation_number
      );

      // =====================================
      // ⑤ reserved_seats に登録
      // =====================================
      const reservedSeatData =
        seats.map((seat) => ({
          reservation_id: reservation.id,
          seat_id: seat,
        }));

      console.log(
        "reserved_seats登録データ:",
        reservedSeatData
      );

      const {
        data: seatData,
        error: seatError,
      } = await supabase
        .from("reserved_seats")
        .insert(reservedSeatData)
        .select("seat_id");

      if (seatError) {
        console.error(
          "reserved_seats登録エラー:",
          seatError
        );

        // 予約だけ残らないように削除
        await supabase
          .from("reservations")
          .delete()
          .eq("id", reservation.id);

        alert(
          "座席情報の登録に失敗しました。\n\n" +
            seatError.message
        );

        setIsSaving(false);
        return;
      }

      console.log(
        "reserved_seats登録成功:",
        seatData
      );

      // =====================================
      // ⑥ 完了画面
      // 予約番号も渡す
      // =====================================
      navigate("/complete", {
        state: {
          reservation_number,
          seats,
          name,
          phone,
          email,
        },
      });

    } catch (error) {
      console.error(
        "予約処理で予期しないエラー:",
        error
      );

      alert(
        "予約処理中にエラーが発生しました。\n\n" +
          error.message
      );

      setIsSaving(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f0e6",
        padding: "30px 20px",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontFamily: "serif",
            letterSpacing: "5px",
            color: "#333",
          }}
        >
          予約確認
        </h1>

        {/* 座席 */}
        <div style={{ marginTop: "30px" }}>
          <h2>座席</h2>

          <p
            style={{
              fontSize: "22px",
              fontWeight: "bold",
            }}
          >
            {seats.length > 0
              ? seats.join(", ")
              : "座席が選択されていません"}
          </p>
        </div>

        {/* 名前 */}
        <div>
          <h2>名前</h2>
          <p>{name || "未入力"}</p>
        </div>

        {/* 電話番号 */}
        <div>
          <h2>電話番号</h2>
          <p>{phone || "未入力"}</p>
        </div>

        {/* メール */}
        <div>
          <h2>メール</h2>
          <p>{email || "未入力"}</p>
        </div>

        {!isValid && (
          <p style={{ color: "#b00020", marginTop: "20px" }}>
            入力内容に不足があります。予約入力画面に戻って確認してください。
          </p>
        )}

        <button
          onClick={() =>
            navigate("/reservation", { state: { seats, name, phone, email } })
          }
          style={{
            marginTop: "25px", marginRight: "12px", padding: "14px 32px",
            fontSize: "16px", border: "1px solid #333", borderRadius: "8px",
            backgroundColor: "white", color: "#333", cursor: "pointer",
          }}
        >
          戻る
        </button>

        {/* 予約確定 */}
        <button
          onClick={handleConfirm}
          disabled={isSaving || !isValid}
          style={{
            marginTop: "25px",
            padding: "14px 45px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            backgroundColor:
              isSaving || !isValid ? "#999" : "#8b0000",
            color: "white",
            cursor:
              isSaving
                ? "not-allowed"
                : "pointer",
          }}
        >
          {isSaving
            ? "予約登録中..."
            : "予約確定"}
        </button>
      </div>
    </div>
  );
}

export default Confirm;