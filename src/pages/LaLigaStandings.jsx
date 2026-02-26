import { laLiga } from "../data/standingsData";
import StandingsTable from "../components/StandingsTable";

function LaLigaStandings() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-950 to-slate-900 flex items-center justify-center p-6">
      
      <div className="w-full max-w-6xl relative">

        {/* การ์ดหลัก */}
        <div className="bg-white/90 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.4)] rounded-3xl p-10 border border-white/20 relative overflow-hidden">

          {/* วงกลมตกแต่งพื้นหลัง */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-red-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>

          {/* Badge ลีก */}
          <div className="flex justify-center mb-4">
            <span className="px-5 py-2 text-sm font-semibold tracking-wider uppercase bg-gradient-to-r from-red-600 to-orange-500 text-white rounded-full shadow-lg">
              La Liga 2025/26
            </span>
          </div>

          {/* หัวข้อ */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-center bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent mb-4">
            ตารางคะแนนลาลีกา 🇪🇸
          </h1>

          <p className="text-center text-gray-600 mb-8">
            อันดับทีมล่าสุดจากศึกฟุตบอลสเปน พร้อมสถิติครบทุกด้าน
          </p>

          <div className="w-32 h-1 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-10 rounded-full"></div>

          {/* ตาราง */}
          <StandingsTable 
            leagueData={laLiga} 
            leagueName="La Liga" 
          />

        </div>
      </div>
    </div>
  );
}

export default LaLigaStandings;