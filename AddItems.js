import { useRef } from "react";
import "./AddItems.css";

const AddItems = ({ newItem, setNewItem, addItem, search, setSearch }) => {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem();
    inputRef.current.focus();
  };

  return (
    <div className="add-items">
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Add item"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <input
        className="search-input"
        type="search"
        placeholder="Search items here"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default AddItems;
