import { db } from './firebase'
import { doc, setDoc } from 'firebase/firestore'

export const initializeData = async () => {
  try {
    console.log('🚀 Starting data initialization...')

    // 1. Comedians データ投入
    console.log('📊 Creating comedians...')

    await setDoc(doc(db, 'comedians', 'reiwa-roman'), {
      id: 'reiwa-roman',
      name: '令和ロマン',
      totalPoints: 10000,
      rank: 1
    })
    console.log('✓ Created: 令和ロマン')

    await setDoc(doc(db, 'comedians', 'sayaka'), {
      id: 'sayaka',
      name: 'さや香',
      totalPoints: 9000,
      rank: 2
    })
    console.log('✓ Created: さや香')

    await setDoc(doc(db, 'comedians', 'shinkuu-jessica'), {
      id: 'shinkuu-jessica',
      name: '真空ジェシカ',
      totalPoints: 8000,
      rank: 3
    })
    console.log('✓ Created: 真空ジェシカ')

    await setDoc(doc(db, 'comedians', 'ya-rens'), {
      id: 'ya-rens',
      name: 'ヤーレンズ',
      totalPoints: 7000,
      rank: 4
    })
    console.log('✓ Created: ヤーレンズ')

    await setDoc(doc(db, 'comedians', 'mograider'), {
      id: 'mograider',
      name: 'モグライダー',
      totalPoints: 6000,
      rank: 5
    })
    console.log('✓ Created: モグライダー')

    // 2. Events データ投入
    console.log('🎭 Creating events...')

    await setDoc(doc(db, 'events', 'm1-2024'), {
      id: 'm1-2024',
      name: 'M-1グランプリ2024',
      date: '2024-12-22',
      tier: 'S',
      format: '漫才',
      multiplier: 10.0
    })
    console.log('✓ Created: M-1グランプリ2024')

    // 3. Performances データ投入
    console.log('🎪 Creating performances...')

    await setDoc(doc(db, 'performances', 'm1-2024-reiwa-roman'), {
      id: 'm1-2024-reiwa-roman',
      comedianId: 'reiwa-roman',
      eventId: 'm1-2024',
      rank: 1,
      basePoints: 1000,
      earnedPoints: 10000
    })
    console.log('✓ Created performance: 令和ロマン')

    await setDoc(doc(db, 'performances', 'm1-2024-sayaka'), {
      id: 'm1-2024-sayaka',
      comedianId: 'sayaka',
      eventId: 'm1-2024',
      rank: 2,
      basePoints: 900,
      earnedPoints: 9000
    })
    console.log('✓ Created performance: さや香')

    await setDoc(doc(db, 'performances', 'm1-2024-shinkuu-jessica'), {
      id: 'm1-2024-shinkuu-jessica',
      comedianId: 'shinkuu-jessica',
      eventId: 'm1-2024',
      rank: 3,
      basePoints: 800,
      earnedPoints: 8000
    })
    console.log('✓ Created performance: 真空ジェシカ')

    await setDoc(doc(db, 'performances', 'm1-2024-ya-rens'), {
      id: 'm1-2024-ya-rens',
      comedianId: 'ya-rens',
      eventId: 'm1-2024',
      rank: 4,
      basePoints: 700,
      earnedPoints: 7000
    })
    console.log('✓ Created performance: ヤーレンズ')

    await setDoc(doc(db, 'performances', 'm1-2024-mograider'), {
      id: 'm1-2024-mograider',
      comedianId: 'mograider',
      eventId: 'm1-2024',
      rank: 5,
      basePoints: 600,
      earnedPoints: 6000
    })
    console.log('✓ Created performance: モグライダー')

    console.log('✅ Data initialization completed successfully!')
    return {
      success: true,
      message: 'All data has been saved to Firestore'
    }

  } catch (error) {
    console.error('❌ Error initializing data:', error)
    throw error
  }
}
