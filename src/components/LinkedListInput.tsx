import React from "react";

interface LinkedListInputProps {
  input: string;
  onInputChange: (value: string) => void;
  onAdd: () => void;
}

const LinkedListInput: React.FC<LinkedListInputProps> = ({
  input,
  onInputChange,
  onAdd,
}) => (
  <div className="row">
    <input
      value={input}
      onChange={(e) => onInputChange(e.target.value)}
      placeholder="데이터 입력"
      onKeyDown={(e) => e.key === "Enter" && onAdd()}
    />
    <button onClick={onAdd}>추가</button>
  </div>
);

export default LinkedListInput;
