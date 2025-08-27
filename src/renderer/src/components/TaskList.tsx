import React, { useState } from 'react'
import { useElectronState } from '../useElectronState'

interface SubtaskFormProps {
  taskId: string
  onAddSubtask: (taskId: string, text: string) => void
}

const SubtaskForm: React.FC<SubtaskFormProps> = ({ taskId, onAddSubtask }) => {
  const [text, setText] = useState('')

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (text.trim()) {
      onAddSubtask(taskId, text.trim())
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="subtask-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a subtask..."
        className="subtask-input"
      />
      <button type="submit" className="add-subtask-btn">
        Add
      </button>
    </form>
  )
}

export const TaskList: React.FC = () => {
  const [state, setState] = useElectronState()
  const [showSubtaskForm, setShowSubtaskForm] = useState<string | null>(null)

  if (state.tasks.length === 0) return null

  const handleAddSubtask = (taskId: string, text: string): void => {
    const newSubtask = {
      id: Date.now().toString(),
      text
    }
    
    const updatedTasks = state.tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: [...task.subtasks, newSubtask]
        }
      }
      return task
    })
    
    setState({ tasks: updatedTasks })
  }

  return (
    <div className="tasks-list">
      <h3>Tasks:</h3>
      <ul>
        {state.tasks.map((task) => (
          <li key={task.id} className="task-item">
            <div className="task-header">
              <span>{task.text}</span>
              <button
                onClick={() => setShowSubtaskForm(showSubtaskForm === task.id ? null : task.id)}
                className="add-subtask-button"
                aria-label="Add subtask"
              >
                +
              </button>
            </div>
            {showSubtaskForm === task.id && (
              <SubtaskForm taskId={task.id} onAddSubtask={handleAddSubtask} />
            )}
            {task.subtasks.length > 0 && (
              <ul className="subtasks">
                {task.subtasks.map((subtask) => (
                  <li key={subtask.id} className="subtask">
                    {subtask.text}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <style>{`
        .tasks-list {
          margin-top: 120px;
          width: 100%;
          max-width: 80vw;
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
        .task-item {
          padding: 16px;
          background: white;
          margin-bottom: 12px;
          border-radius: 8px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: all 0.2s ease;
        }
        
        .task-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        
        .add-subtask-button {
          background: #4a6cf7;
          color: white;
          border: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 16px;
          line-height: 1;
          transition: background-color 0.2s ease;
        }
        
        .add-subtask-button:hover {
          background: #3a5bd9;
        }
        
        .subtask-form {
          display: flex;
          gap: 8px;
          margin-top: 12px;
        }
        
        .subtask-input {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #e1e5eb;
          border-radius: 4px;
          font-size: 14px;
        }
        
        .add-subtask-btn {
          background: #4a6cf7;
          color: white;
          border: none;
          border-radius: 4px;
          padding: 0 12px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }
        
        .add-subtask-btn:hover {
          background: #3a5bd9;
        }
        
        .subtasks {
          margin-top: 8px;
          padding-left: 16px;
          list-style: none;
        }
        
        .subtask {
          padding: 6px 8px;
          background: #f8f9fa;
          margin: 4px 0;
          border-radius: 4px;
          font-size: 14px;
          color: #555;
        }
      `}</style>
    </div>
  )
}

export default TaskList
