import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [list, setList] = useState([]);

  const addItem = () => {
    if (!text.trim()) return;
    setList([...list, text.trim()]);
    setText("");
  };

  const removeItem = (indexToRemove) => {
    setList(list.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  // Qidiruv so'ziga mos elementlarni filtrlash (asl index bilan)
  const filteredItems = list
    .map((item, index) => ({ item, index }))
    .filter(({ item }) =>
      item.toLowerCase().includes(search.trim().toLowerCase())
    );

  return (
    <div className="app-page">
      <div className="app-card">
        <div className="app-header">
          <h1 className="app-title">Mening Ro‘yxatim</h1>
          <p className="app-subtitle">Yangi yozuv qo‘shing yoki qidiring</p>
        </div>

        {/* Yangi element qo'shish */}
        <div className="input-group">
          <input
            type="text"
            className="app-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Kiriting..."
          />
          <button className="send-btn" onClick={addItem}>
            Send
          </button>
        </div>

        {/* Qidiruv bo'limi */}
        {list.length > 0 && (
          <div className="search-group">
            <input
              type="text"
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Ro‘yxatdan qidirish..."
            />
            {search && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearch("")}
                title="Qidiruvni tozalash"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {/* Natijalar */}
        {list.length === 0 ? (
          <div className="empty-state">Ro‘yxat hozircha bo‘sh</div>
        ) : filteredItems.length === 0 ? (
          <div className="empty-state">
            “{search}” bo‘yicha hech narsa topilmadi
          </div>
        ) : (
          <ul className="item-list">
            {filteredItems.map(({ item, index }) => (
              <li key={index} className="list-item">
                <span className="item-text">{item}</span>
                <button
                  className="delete-btn"
                  onClick={() => removeItem(index)}
                  title="O‘chirish"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;