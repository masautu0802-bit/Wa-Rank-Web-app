export default function Ranking({ comedians }) {
  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'text-yellow-600 font-bold'
      case 2: return 'text-gray-500 font-bold'
      case 3: return 'text-orange-600 font-bold'
      default: return 'text-gray-700'
    }
  }

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1: return '👑'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return rank
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <span>🏆</span>
        <span>総合ランキング</span>
      </h2>

      <div className="space-y-3">
        {comedians.slice(0, 10).map((comedian) => (
          <div
            key={comedian.id}
            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <div className={`w-8 text-center font-bold ${getRankColor(comedian.rank)}`}>
              {getRankBadge(comedian.rank)}
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">{comedian.name}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-purple-600">{comedian.totalPoints.toLocaleString()}</p>
              <p className="text-xs text-gray-500">pt</p>
            </div>
          </div>
        ))}
      </div>

      {comedians.length === 0 && (
        <p className="text-center text-gray-500 py-8">データがありません</p>
      )}
    </div>
  )
}
