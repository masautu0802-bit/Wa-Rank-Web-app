import { useState, useEffect } from 'react'
import { db } from './firebase'
import { collection, getDocs } from 'firebase/firestore'
import { initializeData } from './initializeData'
import { addPerformances } from './addPerformances'
import { testFirestoreConnection } from './testFirestore'
import Header from './components/Header'
import DateSlider from './components/DateSlider'
import EventCard from './components/EventCard'
import Ranking from './components/Ranking'

function App() {
  // 今日の日付を取得してフォーマット（YYYY-MM-DD）
  const getTodayString = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const [comedians, setComedians] = useState([])
  const [events, setEvents] = useState([])
  const [performances, setPerformances] = useState([])
  const [selectedDate, setSelectedDate] = useState(getTodayString())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Firestoreテストを実行
    const runTests = async () => {
      console.log('=== FIRESTORE CONNECTION TEST ===')
      const testResult = await testFirestoreConnection()
      console.log('Test result:', testResult)
      console.log('=================================\n')

      // データ取得
      await fetchAllData()

      // 初回ロード時にperformancesデータを追加
      try {
        await addPerformances()
        console.log('Performances added on initial load')
      } catch (err) {
        console.error('Error adding performances:', err)
      }
    }

    runTests()
  }, [])

  const fetchAllData = async () => {
    try {
      setLoading(true)
      setError(null)

      console.log('🔄 Starting data fetch...')
      console.log('Firestore DB instance:', db)

      // 芸人データ取得
      console.log('📊 Fetching comedians...')
      const comediansRef = collection(db, 'comedians')
      console.log('Comedians collection ref:', comediansRef)
      const comediansSnapshot = await getDocs(comediansRef)
      console.log('Comedians snapshot:', comediansSnapshot)
      console.log('Comedians snapshot size:', comediansSnapshot.size)
      console.log('Comedians snapshot empty?:', comediansSnapshot.empty)

      const comediansData = comediansSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      console.log('📊 Comedians data:', comediansData)
      setComedians(comediansData.sort((a, b) => a.rank - b.rank))

      // イベントデータ取得
      console.log('🎭 Fetching events...')
      const eventsRef = collection(db, 'events')
      console.log('Events collection ref:', eventsRef)
      const eventsSnapshot = await getDocs(eventsRef)
      console.log('Events snapshot:', eventsSnapshot)
      console.log('Events snapshot size:', eventsSnapshot.size)
      console.log('Events snapshot empty?:', eventsSnapshot.empty)

      const eventsData = eventsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      console.log('🎭 Events data:', eventsData)
      console.log('🎭 Events dates:', eventsData.map(e => ({ id: e.id, date: e.date, dateType: typeof e.date })))
      setEvents(eventsData)

      // 出演記録データ取得
      console.log('🎪 Fetching performances...')
      const performancesRef = collection(db, 'performances')
      console.log('Performances collection ref:', performancesRef)
      const performancesSnapshot = await getDocs(performancesRef)
      console.log('Performances snapshot:', performancesSnapshot)
      console.log('Performances snapshot size:', performancesSnapshot.size)
      console.log('Performances snapshot empty?:', performancesSnapshot.empty)

      const performancesData = performancesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      console.log('🎪 Performances data:', performancesData)
      setPerformances(performancesData)

      console.log('✅ Data fetch completed')

    } catch (err) {
      setError(err.message)
      console.error('❌ Error fetching data:', err)
      console.error('Error name:', err.name)
      console.error('Error message:', err.message)
      console.error('Error stack:', err.stack)
    } finally {
      setLoading(false)
    }
  }

  // 選択された日付の公演を取得
  const getEventsByDate = () => {
    console.log('🔍 Filtering events...')
    console.log('   Selected date:', selectedDate, '(type:', typeof selectedDate, ')')
    console.log('   All events:', events)
    const filtered = events.filter(event => {
      console.log('   Comparing:', event.date, '===', selectedDate, '→', event.date === selectedDate)
      return event.date === selectedDate
    })
    console.log('   Filtered events:', filtered)
    return filtered
  }

  // イベントの上位出演者を取得
  const getTopPerformers = (eventId) => {
    const eventPerformances = performances.filter(p => p.eventId === eventId)
    return eventPerformances
      .sort((a, b) => a.rank - b.rank)
      .map(p => {
        const comedian = comedians.find(c => c.id === p.comedianId)
        return {
          rank: p.rank,
          name: comedian?.name || p.comedianId,
          points: p.earnedPoints
        }
      })
  }

  const filteredEvents = getEventsByDate()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <DateSlider selectedDate={selectedDate} onDateChange={setSelectedDate} />

      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">読み込み中...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            エラー: {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 公演カードエリア */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {selectedDate} の公演
              </h2>

              {filteredEvents.length === 0 ? (
                <div className="bg-white rounded-lg shadow p-8 text-center">
                  <p className="text-gray-500">この日の公演はありません</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredEvents.map(event => (
                    <EventCard
                      key={event.id}
                      event={event}
                      topPerformers={getTopPerformers(event.id)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* ランキングエリア */}
            <div className="lg:col-span-1">
              <Ranking comedians={comedians} />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
