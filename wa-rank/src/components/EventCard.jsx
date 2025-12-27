export default function EventCard({ event, topPerformers }) {
  const getMedalEmoji = (rank) => {
    switch (rank) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      default: return ''
    }
  }

  const getTierColor = (tier) => {
    switch (tier) {
      case 'S': return 'bg-red-500'
      case 'A': return 'bg-orange-500'
      case 'B': return 'bg-yellow-500'
      case 'C': return 'bg-green-500'
      case 'D': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{event.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className={`px-2 py-1 rounded text-white font-semibold ${getTierColor(event.tier)}`}>
                {event.tier}
              </span>
              <span>|</span>
              <span>{event.format}</span>
              <span>|</span>
              <span className="font-medium">×{event.multiplier}</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-500 mb-1">開催日</p>
          <p className="text-gray-700 font-medium">{event.date}</p>
        </div>

        {topPerformers && topPerformers.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">上位入賞者</p>
            <div className="space-y-2">
              {topPerformers.slice(0, 3).map((performer, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <span className="text-2xl">{getMedalEmoji(performer.rank)}</span>
                  <span className="font-medium text-gray-900">{performer.name}</span>
                  <span className="ml-auto text-sm text-gray-600">{performer.points}pt</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all">
          詳細を見る
        </button>
      </div>
    </div>
  )
}
