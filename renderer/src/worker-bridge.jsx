import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const bridge = window.bridge
const decoder = new TextDecoder('utf-8')
const mainWorker = '/workers/main.js'

const WorkerBridgeContext = createContext(null)

export function WorkerBridgeProvider({ children }) {
  const [label, setLabel] = useState(() => 'v' + bridge.pkg().version)
  const [updateReady, setUpdateReady] = useState(false)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    bridge.startWorker(mainWorker)
    let sentHello = false

    const offWorkerStdout = bridge.onWorkerStdout(mainWorker, (data) => {
      console.log('worker stdout', '[', mainWorker, ']:', decoder.decode(data))
    })
    const offWorkerStderr = bridge.onWorkerStderr(mainWorker, (data) => {
      console.error('worker stderr', '[', mainWorker, ']:', decoder.decode(data))
    })
    const offWorkerIpc = bridge.onWorkerIPC(mainWorker, (data) => {
      const message = decoder.decode(data)
      console.log('worker ipc', '[', mainWorker, ']:', message)

      if (message === 'updating') setLabel('UPDATING...')
      if (message === 'updated') {
        setLabel('Update ready!')
        setUpdateReady(true)
      }

      if (!sentHello) {
        sentHello = true
        bridge.writeWorkerIPC(mainWorker, 'Hello from renderer')
      }
    })
    const offWorkerExit = bridge.onWorkerExit(mainWorker, (code) => {
      console.log('Worker exited with code', code)
    })

    return () => {
      offWorkerStdout()
      offWorkerStderr()
      offWorkerIpc()
      offWorkerExit()
    }
  }, [])

  async function applyUpdate() {
    setUpdating(true)
    try {
      await bridge.applyUpdate()
      await bridge.appAfterUpdate()
    } catch (err) {
      setLabel('Update failed: ' + err.message)
      setUpdateReady(false)
    } finally {
      setUpdating(false)
    }
  }

  const value = useMemo(
    () => ({ label, updateReady, updating, applyUpdate }),
    [label, updateReady, updating]
  )

  return <WorkerBridgeContext.Provider value={value}>{children}</WorkerBridgeContext.Provider>
}

export function useWorkerBridge() {
  const context = useContext(WorkerBridgeContext)
  if (!context) throw new Error('useWorkerBridge must be used within WorkerBridgeProvider')
  return context
}
