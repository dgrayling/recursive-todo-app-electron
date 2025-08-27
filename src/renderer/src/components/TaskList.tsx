import React, { useState } from 'react'
import { useElectronState } from '../useElectronState'
import { Task } from '../useElectronState'

interface TaskItemProps {
  task: Task
  level?: number
  onAddSubtask: (parentId: string, text: string) => void
  onToggleExpand: (taskId: string) => void
}

const TaskItem: React.FC<TaskItemProps> = ({ task, level = 0, onAddSubtask, onToggleExpand }) => {
  const [showSubtaskForm, setShowSubtaskForm] = useState(false)
  const hasSubtasks = task.subtasks.length > 0
  const isExpanded = task.isExpanded !== false

  const handleAddSubtask = (text: string): void => {
    onAddSubtask(task.id, text)
    setShowSubtaskForm(false)
  }

  return (
    <li className="task-item" style={{ marginLeft: `${level * 16}px` }}>
      <div className="task-header">
        {hasSubtasks && (
          <button
            onClick={() => onToggleExpand(task.id)}
            className="toggle-expand"
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? '−' : '+'}
          </button>
        )}
        <span className="task-text">{task.text}</span>
        <button
          onClick={() => setShowSubtaskForm(!showSubtaskForm)}
          className="add-subtask-button"
          aria-label="Add subtask"
        >
          +
        </button>
      </div>

      {showSubtaskForm && <SubtaskForm taskId={task.id} onAddSubtask={handleAddSubtask} />}

      {hasSubtasks && isExpanded && (
        <ul className="subtasks">
          {task.subtasks.map((subtask) => (
            <TaskItem
              key={subtask.id}
              task={subtask}
              level={level + 1}
              onAddSubtask={onAddSubtask}
              onToggleExpand={onToggleExpand}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

interface SubtaskFormProps {
  taskId: string
  onAddSubtask: (text: string) => void
}

const SubtaskForm: React.FC<SubtaskFormProps> = ({ onAddSubtask }) => {
  const [text, setText] = useState('')

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()
    if (text.trim()) {
      onAddSubtask(text.trim())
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
        autoFocus
      />
      <button type="submit" className="add-subtask-btn">
        Add
      </button>
    </form>
  )
}

export const TaskList: React.FC = () => {
  const [state, setState] = useElectronState()

  const updateTaskInState = (
    tasks: Task[],
    taskId: string,
    updater: (task: Task) => Task
  ): Task[] => {
    return tasks.map((task) => {
      if (task.id === taskId) {
        return updater(task)
      }
      if (task.subtasks.length > 0) {
        return {
          ...task,
          subtasks: updateTaskInState(task.subtasks, taskId, updater)
        }
      }
      return task
    })
  }

  const handleAddSubtask = (parentId: string, text: string): void => {
    const newSubtask: Task = {
      id: Date.now().toString(),
      text,
      subtasks: [],
      isExpanded: true
    }

    const updatedTasks = updateTaskInState(state.tasks, parentId, (task) => ({
      ...task,
      subtasks: [...task.subtasks, newSubtask],
      isExpanded: true
    }))

    setState({ tasks: updatedTasks })
  }

  const handleToggleExpand = (taskId: string): void => {
    const updatedTasks = updateTaskInState(state.tasks, taskId, (task) => ({
      ...task,
      isExpanded: !task.isExpanded
    }))
    setState({ tasks: updatedTasks })
  }

  if (state.tasks.length === 0) return null

  return (
    <div className="tasks-list">
      <h3>Tasks:</h3>
      <ul>
        {state.tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onAddSubtask={handleAddSubtask}
            onToggleExpand={handleToggleExpand}
          />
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
          padding: 12px 16px;
          background: white;
          margin-bottom: 8px;
          border-radius: 6px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
          transition: all 0.2s ease;
          position: relative;
        }
        
        .task-header {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .task-text {
          flex: 1;
        }
        
        .toggle-expand {
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f0f0f0;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          padding: 0;
          font-size: 14px;
          line-height: 1;
        }
        
        .add-subtask-button {
          background: #4a6cf7;
          color: white;
          border: none;
          width: 20px;
          height: 20px;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 14px;
          line-height: 1;
          transition: background-color 0.2s ease;
          flex-shrink: 0;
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
          padding-left: 0;
          list-style: none;
          border-left: 2px solid #eee;
          margin-left: 8px;
          padding-left: 8px;
        }
        
        .subtask-input {
          font-size: 14px;
          padding: 6px 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
          width: 100%;
        }
      `}</style>
    </div>
  )
}

export default TaskList
