import React, { useRef, FormEvent } from 'react';

interface TaskInputProps {
  onAddTask: (value: string) => Promise<void>;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const value = inputRef.current?.value;
    if (value) {
      await onAddTask(value);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="input-container">
      <form className="input-box" onSubmit={handleSubmit}>
        <input
          type="text"
          ref={inputRef}
          placeholder="Type something..."
          className="styled-input"
        />
      </form>
      <style>{`
        .input-container {
          position: fixed;
          top: 40px;
          width: 100%;
          background: #f5f7fa;
          padding: 20px 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .input-box {
          width: 100%;
          max-width: 500px;
          padding: 0 20px;
        }
        .styled-input {
          width: 100%;
          padding: 10px 15px;
          font-size: 16px;
          border: 1px solid #ddd;
          border-radius: 4px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .styled-input:focus {
          outline: none;
          border-color: #4a90e2;
          box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
        }
      `}</style>
    </div>
  );
};

export default TaskInput;
