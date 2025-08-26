import React, { useRef } from 'react'

function App(): React.JSX.Element {
  const inputRef = useRef<HTMLInputElement>(null)

  const addTask = (value: string): void => window.electron.ipcRenderer.send('addTask', value)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    const value = inputRef.current?.value
    if (value) {
      addTask(value)
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  return (
    <div className="app-container">
      <div className="input-container">
        <form className="input-box" onSubmit={handleSubmit}>
          <input
            type="text"
            ref={inputRef}
            placeholder="Type something..."
            className="styled-input"
          />
        </form>
      </div>
      <style>{`
        .app-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          min-width: 100vw;
          background: #f5f7fa;
          padding: 20px;
        }
        .input-container {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          max-width: 500px;
        }
        .input-box {
          position: relative;
          flex: 1;
        }
        .styled-input {
          width: 100%;
          padding: 16px 20px;
          font-size: 16px;
          color: #333;
          background: white;
          border: 2px solid #e1e5eb;
          border-radius: 12px;
          outline: none;
          transition: all 0.3s ease;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }
        .styled-input:focus {
          border-color: #4a6cf7;
          box-shadow: 0 0 0 3px rgba(74, 108, 247, 0.1);
        }
        .input-highlight {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: #4a6cf7;
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  )
}

export default App
