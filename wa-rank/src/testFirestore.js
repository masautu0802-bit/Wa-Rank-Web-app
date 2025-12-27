import { db } from './firebase'
import { collection, getDocs, doc, setDoc } from 'firebase/firestore'

export const testFirestoreConnection = async () => {
  console.log('🧪 Testing Firestore connection...')
  console.log('Database instance:', db)
  console.log('Database type:', db.type)
  console.log('Database app:', db.app)

  try {
    // テスト1: シンプルな読み取り
    console.log('\n📖 Test 1: Reading events collection')
    const eventsRef = collection(db, 'events')
    console.log('Collection reference created:', eventsRef)
    console.log('Collection path:', eventsRef.path)

    const snapshot = await getDocs(eventsRef)
    console.log('Snapshot received:', snapshot)
    console.log('Snapshot size:', snapshot.size)
    console.log('Snapshot empty:', snapshot.empty)

    if (!snapshot.empty) {
      snapshot.forEach(doc => {
        console.log('Document ID:', doc.id)
        console.log('Document data:', doc.data())
      })
    }

    // テスト2: 書き込みテスト
    console.log('\n✍️ Test 2: Writing test document')
    const testRef = doc(db, 'test', 'connection-test')
    await setDoc(testRef, {
      timestamp: new Date().toISOString(),
      test: 'Firestore connection test'
    })
    console.log('✅ Test document written successfully')

    // テスト3: テストドキュメントの読み取り
    console.log('\n📖 Test 3: Reading test collection')
    const testSnapshot = await getDocs(collection(db, 'test'))
    console.log('Test collection size:', testSnapshot.size)

    return {
      success: true,
      eventsCount: snapshot.size,
      message: 'Firestore connection successful'
    }

  } catch (error) {
    console.error('❌ Firestore test failed:', error)
    console.error('Error code:', error.code)
    console.error('Error message:', error.message)
    console.error('Error details:', error)

    return {
      success: false,
      error: error.message,
      errorCode: error.code
    }
  }
}
