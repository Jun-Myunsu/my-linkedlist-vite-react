import { useMemo, useRef, useState } from "react";
import { MyLinkedList } from "./utils/MyLinkedList";
import LinkedListInput from "./components/LinkedListInput";
import LinkedListGet from "./components/LinkedListGet";
import LinkedListView from "./components/LinkedListView";

export default function App() {
  const listRef = useRef(new MyLinkedList<string>());
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [getIdx, setGetIdx] = useState("");
  const got = useMemo(() => {
    const i = Number.isInteger(+getIdx) ? parseInt(getIdx) : NaN;
    if (Number.isNaN(i)) return null;
    return listRef.current.get(i);
  }, [getIdx, items]);

  const selectedIndex = useMemo(() => {
    const i = Number.isInteger(+getIdx) ? parseInt(getIdx) : NaN;
    return Number.isNaN(i) ? null : i;
  }, [getIdx]);

  const add = () => {
    const value = input.trim();
    if (!value) return;
    listRef.current.add(value);
    setItems([...listRef.current.toArray()]);
    setInput("");
  };

  const remove = (i: number) => {
    listRef.current.delete(i);
    setItems([...listRef.current.toArray()]);
  };

  const handleInputChange = (value: string) => setInput(value);
  const handleGetIdxChange = (value: string) => setGetIdx(value);
  const handleGet = () => setGetIdx(getIdx);

  return (
    <div className="wrap">
      <h1>MyLinkedList</h1>

      <LinkedListInput
        input={input}
        onInputChange={handleInputChange}
        onAdd={add}
      />

      <LinkedListGet
        getIdx={getIdx}
        onGetIdxChange={handleGetIdxChange}
        onGet={handleGet}
        got={got}
        selectedIndex={selectedIndex}
      />

      <LinkedListView
        items={items}
        onRemove={remove}
        selectedIndex={selectedIndex}
      />
    </div>
  );
}
