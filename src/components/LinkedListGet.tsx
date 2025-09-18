import React from "react";

interface LinkedListGetProps {
  getIdx: string;
  onGetIdxChange: (value: string) => void;
  onGet: () => void;
  got: string | null;
  selectedIndex?: number | null;
}

const LinkedListGet: React.FC<LinkedListGetProps> = ({
  getIdx,
  onGetIdxChange,
  onGet,
  got,
  selectedIndex = null,
}) => {
  const resultText = got === null ? "null" : got;
  return (
    <div className="row get-row">
      <div className="input-section">
        <input
          value={getIdx}
          onChange={(e) => onGetIdxChange(e.target.value)}
          placeholder="인덱스 입력"
        />
        <button onClick={onGet}>출력</button>
      </div>
      <div className="get-result">
        <strong style={{ marginRight: 8 }}>결과</strong>
        <span className="result-badge">{resultText}</span>
        {selectedIndex !== null ? (
          <span className="muted" style={{ marginLeft: 8 }}>
            선택된 인덱스: #{selectedIndex}
          </span>
        ) : (
          <span className="muted" style={{ marginLeft: 8 }}>
            인덱스를 입력하세요
          </span>
        )}
      </div>
    </div>
  );
};

export default LinkedListGet;
