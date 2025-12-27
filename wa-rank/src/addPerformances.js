import { db } from './firebase'
import { doc, setDoc } from 'firebase/firestore'

export const addPerformances = async () => {
  try {
    console.log('🚀 Adding remaining performances...')

    // 2. ドンデコルテ（2位）
    await setDoc(doc(db, 'performances', 'm1-2025-dondecolte'), {
      id: 'm1-2025-dondecolte',
      comedianId: 'dondecolte',
      eventId: 'm1-2025',
      rank: 2,
      basePoints: 600,
      earnedPoints: 6000
    })
    console.log('✓ Created performance: ドンデコルテ (2位)')

    // 3. エバース（3位）
    await setDoc(doc(db, 'performances', 'm1-2025-evers'), {
      id: 'm1-2025-evers',
      comedianId: 'evers',
      eventId: 'm1-2025',
      rank: 3,
      basePoints: 400,
      earnedPoints: 4000
    })
    console.log('✓ Created performance: エバース (3位)')

    // 4. 真空ジェシカ（4位）
    await setDoc(doc(db, 'performances', 'm1-2025-shinkuu-jessica'), {
      id: 'm1-2025-shinkuu-jessica',
      comedianId: 'shinkuu-jessica',
      eventId: 'm1-2025',
      rank: 4,
      basePoints: 280,
      earnedPoints: 2800
    })
    console.log('✓ Created performance: 真空ジェシカ (4位)')

    // 5. ヤーレンズ（5位）
    await setDoc(doc(db, 'performances', 'm1-2025-ya-rens'), {
      id: 'm1-2025-ya-rens',
      comedianId: 'ya-rens',
      eventId: 'm1-2025',
      rank: 5,
      basePoints: 200,
      earnedPoints: 2000
    })
    console.log('✓ Created performance: ヤーレンズ (5位)')

    console.log('✅ All performances added successfully!')
    return {
      success: true,
      message: '4件のperformanceデータを追加しました'
    }

  } catch (error) {
    console.error('❌ Error adding performances:', error)
    throw error
  }
}
