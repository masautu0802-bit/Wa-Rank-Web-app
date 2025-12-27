import { db } from './firebase'
import { collection, doc, setDoc, writeBatch } from 'firebase/firestore'

// ティア別の倍率設定
const TIER_MULTIPLIERS = {
  'S': 10.0,
  'A': 5.0,
  'B': 3.0,
  'C': 2.0,
  'D': 1.0
}

// 順位別の基礎点
const RANK_BASE_POINTS = {
  1: 1000,
  2: 900,
  3: 800,
  4: 700,
  5: 600,
  6: 500,
  7: 450,
  8: 400,
  9: 350,
  10: 300
}

export const seedDatabase = async () => {
  try {
    const batch = writeBatch(db)

    // 1. イベントデータ作成
    const eventData = {
      id: 'm1-2024',
      name: 'M-1グランプリ2024',
      date: '2024-12-22',
      tier: 'S',
      format: '漫才',
      multiplier: TIER_MULTIPLIERS['S']
    }

    const eventRef = doc(db, 'events', eventData.id)
    batch.set(eventRef, eventData)

    // 2. 芸人データ作成（上位5組）
    const comedians = [
      { id: 'reiwa-roman', name: '令和ロマン', rank: 1 },
      { id: 'sayaka', name: 'さや香', rank: 2 },
      { id: 'shinkuu-jessica', name: '真空ジェシカ', rank: 3 },
      { id: 'ya-rens', name: 'ヤーレンズ', rank: 4 },
      { id: 'moguライダー', name: 'モグライダー', rank: 5 }
    ]

    // 3. 出演記録データ作成
    const performances = []

    comedians.forEach((comedian, index) => {
      const finalRank = index + 1 // 1位から5位
      const basePoints = RANK_BASE_POINTS[finalRank]
      const earnedPoints = basePoints * eventData.multiplier

      // 芸人データをバッチに追加
      const comedianRef = doc(db, 'comedians', comedian.id)
      batch.set(comedianRef, {
        id: comedian.id,
        name: comedian.name,
        totalPoints: earnedPoints,
        rank: finalRank
      })

      // 出演記録データを作成
      const performanceId = `${eventData.id}-${comedian.id}`
      const performanceRef = doc(db, 'performances', performanceId)
      batch.set(performanceRef, {
        id: performanceId,
        comedianId: comedian.id,
        eventId: eventData.id,
        rank: finalRank,
        basePoints: basePoints,
        earnedPoints: earnedPoints
      })

      performances.push({
        performanceId,
        comedianName: comedian.name,
        rank: finalRank,
        basePoints,
        earnedPoints
      })
    })

    // バッチコミット
    await batch.commit()

    return {
      success: true,
      event: eventData,
      comedians: comedians,
      performances: performances
    }
  } catch (error) {
    console.error('Error seeding database:', error)
    throw error
  }
}

export const clearDatabase = async () => {
  // 必要に応じて、既存データをクリアする関数
  // 注意: 本番環境では使用しないこと
  console.warn('Clear database function called')
}
