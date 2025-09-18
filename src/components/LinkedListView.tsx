import React from "react";

interface LinkedListViewProps {
  items: string[];
  onRemove: (i: number) => void;
  selectedIndex?: number | null;
}

const LinkedListView: React.FC<LinkedListViewProps> = ({
  items,
  onRemove,
  selectedIndex = null,
}) => {
  if (items.length === 0) {
    return (
      <div className="muted">
        아직 데이터가 없습니다. 데이터를 추가해주세요.
      </div>
    );
  }

  return (
    <div className="linkedlist-row">
      {items.map((v, i) => {
        const selected = selectedIndex === i;
        return (
          <div className={`node ${selected ? "selected" : ""}`} key={i}>
            <div className="node-content">
              <div className="node-index">#{i}</div>
              <div className="node-value">{v}</div>
            </div>
            <div className="node-actions">
              <button onClick={() => onRemove(i)}>삭제</button>
            </div>
            {i < items.length - 1 && <div className="arrow">→</div>}
          </div>
        );
      })}
    </div>
  );
};

export default LinkedListView;
