function UCLPage() {
  const standings = [
    {
      team: "Real Madrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
      played: 6,
      win: 5,
      draw: 0,
      lose: 1,
      points: 15,
    },
    {
      team: "Bayern Munich",
      logo: "https://campus-training.fcbayern.com/uploads/client/portal_heaven_topbar_logo/1/regular_FC_Bayern_Logo_3C.png",
      played: 6,
      win: 4,
      draw: 1,
      lose: 1,
      points: 13,
    },
    {
      team: "Arsenal",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
      played: 6,
      win: 4,
      draw: 0,
      lose: 2,
      points: 12,
    },
    {
      team: "Inter Milan",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg",
      played: 6,
      win: 3,
      draw: 2,
      lose: 1,
      points: 11,
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-950 via-indigo-950 to-black text-white p-10 overflow-hidden">

      {/* 🌌 ดาวพื้นหลังลอย */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="stars"></div>

        {/* ✨ ดาววิบวับ */}
        <div className="absolute top-20 left-20 text-2xl twinkle">⭐</div>
        <div className="absolute top-40 right-32 text-xl twinkle">✨</div>

        {/* 🌠 Shooting Stars */}
        <div className="shooting-star"></div>
        <div className="shooting-star delay"></div>
      </div>

      <div className="relative z-10">

        <div className="flex flex-col items-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-widest text-blue-300 drop-shadow-[0_0_20px_rgba(0,150,255,0.8)]">
            ⭐ UEFA Champions League ⭐
          </h1>
          <div className="w-40 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mt-4 rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto bg-blue-950/60 backdrop-blur-xl rounded-3xl shadow-[0_0_60px_rgba(0,120,255,0.4)] overflow-hidden border border-blue-500">

          <table className="w-full text-center">
            <thead className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white text-lg">
              <tr>
                <th className="p-4">#</th>
                <th>ทีม</th>
                <th>แข่ง</th>
                <th>ชนะ</th>
                <th>เสมอ</th>
                <th>แพ้</th>
                <th>แต้ม</th>
              </tr>
            </thead>

            <tbody>
              {standings.map((team, index) => (
                <tr
                  key={index}
                  className={`border-t border-blue-800 transition duration-300 hover:bg-blue-800/40 ${
                    index === 0
                      ? "bg-yellow-500/10 shadow-[0_0_20px_rgba(255,215,0,0.6)]"
                      : ""
                  }`}
                >
                  <td className="p-4 font-bold text-blue-300">
                    {index === 0 ? "👑 1" : index + 1}
                  </td>

                  <td className="flex items-center justify-center gap-3 p-4 font-semibold">
                    <img
                      src={team.logo}
                      alt={team.team}
                      className="w-8 h-8 object-contain drop-shadow-lg"
                    />
                    {team.team}
                  </td>

                  <td>{team.played}</td>
                  <td>{team.win}</td>
                  <td>{team.draw}</td>
                  <td>{team.lose}</td>
                  <td className="font-bold text-blue-300">
                    {team.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      {/* 🔥 Animations */}
      <style>
        {`
          @keyframes moveStars {
            from { transform: translateY(0px); }
            to { transform: translateY(-2000px); }
          }

          @keyframes twinkle {
            0%,100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.5); }
          }

          @keyframes shooting {
            0% {
              transform: translateX(0) translateY(0) rotate(45deg);
              opacity: 1;
            }
            100% {
              transform: translateX(800px) translateY(800px) rotate(45deg);
              opacity: 0;
            }
          }

          .stars {
            position: absolute;
            width: 100%;
            height: 2000px;
            background: transparent;
            box-shadow:
              50px 200px white,
              150px 400px white,
              300px 600px white,
              450px 800px white,
              600px 1200px white,
              750px 1600px white,
              900px 300px white,
              1100px 900px white,
              1300px 1500px white,
              1600px 500px white;
            animation: moveStars 60s linear infinite;
          }

          .twinkle {
            animation: twinkle 2s infinite ease-in-out;
          }

          .shooting-star {
            position: absolute;
            top: 0;
            left: -200px;
            width: 3px;
            height: 120px;
            background: linear-gradient(white, transparent);
            animation: shooting 3s linear infinite;
          }

          .shooting-star.delay {
            top: 100px;
            animation-delay: 5s;
          }
        `}
      </style>

    </div>
  );
}

export default UCLPage;