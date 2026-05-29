import { useWorkerBridge } from './worker-bridge.jsx'

export function App() {
  const { label, updateReady, updating, applyUpdate } = useWorkerBridge()

  return (
    <main className='flex h-screen items-center justify-center bg-linear-to-br from-[#21c437] to-[#0e4f15] text-white'>
      <div className='text-center'>
        <h1 className='text-5xl font-bold drop-shadow-md'>{label}</h1>
        <p className='mt-3 text-lg font-medium text-white/80'>Vite + React + Tailwind</p>
        {updateReady && (
          <button
            className='mt-5 rounded-lg border-2 border-white bg-green-700 px-6 py-3 text-lg hover:bg-lime-300 hover:text-green-950 disabled:opacity-60'
            disabled={updating}
            onClick={applyUpdate}
          >
            {updating ? 'Updating...' : 'Apply update'}
          </button>
        )}
      </div>
    </main>
  )
}
