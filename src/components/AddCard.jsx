import { useState } from "react";

export default function AddCard({ column, dispatch }) {
  const [title, setTitle] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;

    dispatch({
      type: "ADD_CARD",
      payload: {
        id: Date.now(),
        title,
        column,
      },
    });

    setTitle("");
  };

  return (
    <div style={{ marginTop: "15px" }}>
      <input
        type="text"
        placeholder="New Card"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}