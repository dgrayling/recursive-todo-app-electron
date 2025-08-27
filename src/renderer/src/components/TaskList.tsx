import React from 'react'
import { useElectronState } from '../useElectronState'

export const TaskList: React.FC = () => {
  const [state] = useElectronState()

  if (state.tasks.length === 0) return null

  return (
    <div className="tasks-list">
      <h3>Tasks:</h3>
      <ul>
        {state.tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
      <style>{`
        .tasks-list {
          margin-top: 120px;
          width: 100%;
          max-width: 500px;
          padding: 0 20px;
        }
        .tasks-list h3 {
          color: #333;
          margin-bottom: 16px;
          font-size: 18px;
        }
        .tasks-list ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .tasks-list li {
          padding: 12px 16px;
          background: white;
          margin-bottom: 8px;
          border-radius: 6px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          cursor: pointer;
        }
        .tasks-list li:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .tasks-list li:active {
          transform: translateY(0);
        }
      `}</style>
    </div>
  )
}

export default TaskList
