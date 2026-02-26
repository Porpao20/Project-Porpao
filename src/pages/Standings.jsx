import { useState } from "react";

function Standings() {
  const [activeLeague, setActiveLeague] = useState("premier");

  const premierLeagueLogo =
    "https://assets.football-logos.cc/logos/england/700x700/english-premier-league--no-text.a4faae06.png";

  const laLigaLogo =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/LaLiga_EA_Sports_2023_Vertical_Logo.svg/1280px-LaLiga_EA_Sports_2023_Vertical_Logo.svg.png";

  const uclLogo =
    "https://upload.wikimedia.org/wikipedia/en/thumb/f/f5/UEFA_Champions_League.svg/960px-UEFA_Champions_League.svg.png";

  /* ---------------- พรีเมียร์ลีก ---------------- */
  const premierLeague = [
    { pos: 1, team: "Manchester City", logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg", played: 25, points: 60, gd: 35 },
    { pos: 2, team: "Arsenal", logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg", played: 25, points: 58, gd: 30 },
    { pos: 3, team: "Liverpool", logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg", played: 25, points: 55, gd: 28 },
    { pos: 4, team: "Chelsea", logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg", played: 25, points: 50, gd: 18 },
    { pos: 18, team: "Luton Town", logo: "https://upload.wikimedia.org/wikipedia/en/9/9d/Luton_Town_logo.svg", played: 25, points: 20, gd: -15 },
    { pos: 19, team: "Burnley", logo: "https://upload.wikimedia.org/wikipedia/en/6/6d/Burnley_FC_Logo.svg", played: 25, points: 18, gd: -20 },
    { pos: 20, team: "Sheffield United", logo: "https://upload.wikimedia.org/wikipedia/en/9/9c/Sheffield_United_FC_logo.svg", played: 25, points: 15, gd: -25 },
  ];

  /* ---------------- ลาลีกา ---------------- */
  const laLiga = [
    { pos: 1, team: "Real Madrid", logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg", played: 25, points: 62, gd: 40 },
    { pos: 2, team: "Barcelona", logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg", played: 25, points: 57, gd: 32 },
    { pos: 3, team: "Atletico Madrid", logo: "https://upload.wikimedia.org/wikipedia/en/f/f9/Atletico_Madrid_Logo_2024.svg", played: 25, points: 52, gd: 20 },
    { pos: 4, team: "Girona", logo: "https://upload.wikimedia.org/wikipedia/en/f/f7/Girona_FC_Logo.svg", played: 25, points: 49, gd: 15 },
    { pos: 18, team: "Cádiz", logo: "https://upload.wikimedia.org/wikipedia/en/5/58/C%C3%A1diz_CF_logo.svg", played: 25, points: 21, gd: -10 },
    { pos: 19, team: "Granada", logo: "https://upload.wikimedia.org/wikipedia/en/d/d5/Logo_of_Granada_Club_de_F%C3%BAtbol.svg", played: 25, points: 18, gd: -18 },
    { pos: 20, team: "Almería", logo: "https://upload.wikimedia.org/wikipedia/en/4/4a/UD_Almeria_logo.svg", played: 25, points: 14, gd: -30 },
  ];

  /* ---------------- UCL (เพิ่ม logo แล้ว) ---------------- */
  const uclData = [
    {
      pos: 1,
      team: "Real Madrid",
      logo: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg",
      played: 6,
      win: 5,
      draw: 1,
      loss: 0,
      gf: 14,
      ga: 5,
      pts: 16,
    },
    {
      pos: 2,
      team: "Man City",
      logo: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg",
      played: 6,
      win: 4,
      draw: 2,
      loss: 0,
      gf: 12,
      ga: 4,
      pts: 14,
    },
    {
      pos: 3,
      team: "Bayern",
      logo: "https://campus-training.fcbayern.com/uploads/client/portal_heaven_topbar_logo/1/regular_FC_Bayern_Logo_3C.png",
      played: 6,
      win: 4,
      draw: 1,
      loss: 1,
      gf: 13,
      ga: 6,
      pts: 13,
    },
    {
      pos: 4,
      team: "Barcelona",
      logo: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg",
      played: 6,
      win: 3,
      draw: 2,
      loss: 1,
      gf: 10,
      ga: 7,
      pts: 11,
    },
  ];

  const getLeagueData = () => {
    if (activeLeague === "premier") return premierLeague;
    if (activeLeague === "laliga") return laLiga;
    return uclData;
  };

  const getLeagueLogo = () => {
    if (activeLeague === "premier") return premierLeagueLogo;
    if (activeLeague === "laliga") return laLigaLogo;
    return uclLogo;
  };

  const getLeagueTitle = () => {
    if (activeLeague === "premier") return "พรีเมียร์ลีก";
    if (activeLeague === "laliga") return "ลาลีกา";
    return "UEFA Champions League";
  };

  const getLeagueColor = () => {
    if (activeLeague === "premier") return "bg-purple-700";
    if (activeLeague === "laliga") return "bg-red-600";
    return "bg-blue-700";
  };

  const currentData = getLeagueData();

  return (
    <div className="bg-gray-900 min-h-screen p-8">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-white">
        ตารางคะแนน 🏆
      </h1>

      <div className="flex justify-center mb-8 gap-4 flex-wrap">
        <button onClick={() => setActiveLeague("premier")}
          className={`px-6 py-2 rounded-full font-semibold ${activeLeague === "premier" ? "bg-purple-700 text-white" : "bg-gray-300"}`}>
          พรีเมียร์ลีก
        </button>

        <button onClick={() => setActiveLeague("laliga")}
          className={`px-6 py-2 rounded-full font-semibold ${activeLeague === "laliga" ? "bg-red-600 text-white" : "bg-gray-300"}`}>
          ลาลีกา
        </button>

        <button onClick={() => setActiveLeague("ucl")}
          className={`px-6 py-2 rounded-full font-semibold ${activeLeague === "ucl" ? "bg-blue-700 text-white" : "bg-gray-300"}`}>
          UCL
        </button>
      </div>

      <div className={`${getLeagueColor()} text-white rounded-t-2xl p-6 flex items-center justify-center gap-4`}>
        <img src={getLeagueLogo()} alt="league-logo" className="h-12 bg-white p-2 rounded" />
        <h2 className="text-2xl font-bold">{getLeagueTitle()}</h2>
      </div>

      <div className="bg-white shadow-2xl rounded-b-2xl p-6 overflow-x-auto">
        {activeLeague !== "ucl" ? (
          <table className="w-full text-center text-black">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3">#</th>
                <th className="p-3 text-left">ทีม</th>
                <th className="p-3">แข่ง</th>
                <th className="p-3">GD</th>
                <th className="p-3">แต้ม</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((team) => (
                <tr key={team.pos} className="border-b hover:bg-gray-100">
                  <td className="p-3">{team.pos}</td>
                  <td className="p-3 text-left flex items-center gap-3">
                    <img src={team.logo} alt={team.team} className="w-6 h-6" />
                    {team.team}
                  </td>
                  <td className="p-3">{team.played}</td>
                  <td className="p-3">{team.gd > 0 ? `+${team.gd}` : team.gd}</td>
                  <td className="p-3 font-bold">{team.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-center text-black">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3">#</th>
                <th className="p-3 text-left">ทีม</th>
                <th className="p-3">แข่ง</th>
                <th className="p-3">W</th>
                <th className="p-3">D</th>
                <th className="p-3">L</th>
                <th className="p-3">GF</th>
                <th className="p-3">GA</th>
                <th className="p-3">แต้ม</th>
              </tr>
            </thead>
            <tbody>
              {uclData.map((team) => (
                <tr key={team.pos} className="border-b hover:bg-gray-100">
                  <td className="p-3">{team.pos}</td>
                  <td className="p-3 text-left flex items-center gap-3">
                    <img src={team.logo} alt={team.team} className="w-6 h-6" />
                    {team.team}
                  </td>
                  <td className="p-3">{team.played}</td>
                  <td className="p-3">{team.win}</td>
                  <td className="p-3">{team.draw}</td>
                  <td className="p-3">{team.loss}</td>
                  <td className="p-3">{team.gf}</td>
                  <td className="p-3">{team.ga}</td>
                  <td className="p-3 font-bold">{team.pts}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Standings;