import { useState, useEffect } from "react";

function WorldCupPage() {
  const [selected, setSelected] = useState(null);
  const [showBracket, setShowBracket] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowBracket(true), 2500);
  }, []);

  const eliminatedTeams = ["บราซิล", "ญี่ปุ่น"];
  const isChampionPath = (team) => selected === team;
  const isEliminated = (team) => eliminatedTeams.includes(team);

  return (
    <div
      className="wc-wrapper min-h-screen relative overflow-hidden text-white"
      style={{
        background: "#000",
      }}
    >
      {/* ===== พื้นหลังดำทองวิบวับ ===== */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(circle at 20% 30%, rgba(255,215,0,0.15), transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(255,215,0,0.12), transparent 40%),
            radial-gradient(circle at 50% 50%, rgba(255,215,0,0.08), transparent 60%)
          `,
          animation: "shimmer 5s ease-in-out infinite alternate",
          zIndex: -1,
        }}
      />

      <style>
        {`
          @keyframes shimmer {
            0% { filter: brightness(1); }
            100% { filter: brightness(1.4); }
          }
        `}
      </style>

      {!showBracket && (
        <div className="wc-intro text-center pt-40">
          <h1>🌍 FIFA WORLD CUP</h1>
        </div>
      )}

      {showBracket && (
        <div className="bracket">

          {/* ซ้าย */}
          <div className="side">
            <div
              className={`team ${isChampionPath("อาร์เจนตินา") ? "active" : ""
                }`}
              onClick={() => setSelected("อาร์เจนตินา")}
            >
              อาร์เจนตินา
            </div>

            <div className="team eliminated">
              บราซิล
            </div>
          </div>

          {/* เส้นซ้าย */}
          <div
            className={`line left ${isChampionPath("อาร์เจนตินา") ? "glow" : ""
              }`}
          ></div>

          {/* กลาง */}
          <div className="center">
            <div className="final-box">
              อาร์เจนตินา VS ฝรั่งเศส
            </div>

            <div className="trophy-container">
              <div className="trophy-3d">🏆</div>
            </div>

            <div className="champion">
              👑 แชมป์โลก: ฝรั่งเศส
            </div>
            <div className="mt-12 flex justify-center">
              <div className="bg-black/40 border border-yellow-600/40 backdrop-blur-md rounded-2xl px-10 py-6 shadow-[0_0_30px_rgba(255,215,0,0.2)]">

                <h3 className="text-xl font-bold text-yellow-400 mb-4 text-center">
                  สถิติรอบชิงชนะเลิศ
                </h3>

                <div className="grid grid-cols-3 gap-8 text-center text-sm md:text-base">
                  <div>
                    <p className="text-gray-400">การครองบอล</p>
                    <p className="text-yellow-300 font-bold">54%</p>
                  </div>
                  <div>
                    <p className="text-gray-400">ยิงเข้ากรอบ</p>
                    <p className="text-yellow-300 font-bold">8 ครั้ง</p>
                  </div>
                  <div>
                    <p className="text-gray-400">เตะมุม</p>
                    <p className="text-yellow-300 font-bold">5 ครั้ง</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* เส้นขวา */}
          <div
            className={`line right ${isChampionPath("ฝรั่งเศส") ? "glow" : ""
              }`}
          ></div>

          {/* ขวา */}
          <div className="side">
            <div
              className={`team ${isChampionPath("ฝรั่งเศส") ? "active" : ""
                }`}
              onClick={() => setSelected("ฝรั่งเศส")}
            >
              ฝรั่งเศส
            </div>

            <div className="team eliminated">
              ญี่ปุ่น
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default WorldCupPage;