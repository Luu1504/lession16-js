const teamHistory = [
   {
      name: "Messi",
      position: "Forward",
      nationality: "Argentina",
      seasons: {
         "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
         "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
         "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
      },
   },
   {
      name: "Ronaldo",
      position: "Forward",
      nationality: "Portugal",
      seasons: {
         "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
         "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
         "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
      },
   },
];

function generatePlayerSeasonReport(playerName, history) {
   const player = history.find((p) => p.name === playerName);
   if (!player) return null;

   let m = 0, g = 0, a = 0, y = 0;
   let best = { season: "", goals: -1, assists: -1 };

   Object.entries(player.seasons).forEach(([year, data]) => {
      m += data.matches;
      g += data.goals;
      a += data.assists;
      y += data.yellowCards;

      if (data.goals > best.goals || (data.goals === best.goals && data.assists > best.assists)) {
         best = { season: year, goals: data.goals, assists: data.assists };
      }
   });

   return {
      ...player,
      stats: {
         totalMatches: m,
         totalGoals: g,
         totalAssists: a,
         avgGoals: (g / m).toFixed(2),
         best
      }
   };
}

const report = generatePlayerSeasonReport("Messi", teamHistory);
const output = document.getElementById("report-output");

if (report) {
   output.innerHTML = `
        <div class="report-item"><span class="highlight">Tên:</span> ${report.name}</div>
        <div class="report-item"><span class="highlight">Vị trí:</span> ${report.position}</div>
        <div class="report-item"><span class="highlight">Quốc tịch:</span> ${report.nationality}</div>
        <div class="report-item"><span class="highlight">Tổng bàn thắng:</span> ${report.stats.totalGoals}</div>
        <div class="report-item"><span class="highlight">Hiệu suất:</span> ${report.stats.avgGoals} bàn/trận</div>
        <div class="best-season">
            <div class="highlight">Mùa giải tốt nhất: ${report.stats.best.season}</div>
            <div>Bàn thắng: ${report.stats.best.goals} | Kiến tạo: ${report.stats.best.assists}</div>
        </div>
    `;
}