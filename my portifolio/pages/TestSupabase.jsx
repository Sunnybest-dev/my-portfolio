import { useState } from 'react';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '../src/lib/firebase';

export default function TestSupabase() {
  const [status, setStatus] = useState('');

  async function testFirestore() {
    try {
      await addDoc(collection(db, 'test'), { message: 'Firebase connected!', ts: Date.now() });
      const snap = await getDocs(collection(db, 'test'));
      setStatus(`✅ Firestore working! Docs: ${snap.size}`);
    } catch (err) {
      setStatus(`❌ Error: ${err.message}`);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-2xl font-bold">Firebase Connection Test</h1>
      <button onClick={testFirestore} className="px-8 py-3 bg-yellow-600 rounded-full font-semibold">
        Test Firestore
      </button>
      {status && <p className="text-lg">{status}</p>}
    </div>
  );
}
