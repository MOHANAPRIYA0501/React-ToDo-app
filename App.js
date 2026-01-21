import "./App.css";
import Home from "./Home";
import Content from "./Content";
import AddItems from "./AddItems";
import { useEffect, useState } from "react";

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("lakshmi");
    return saved ? JSON.parse(saved) : [];
  });

  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("lakshmi", JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!newItem.trim()) return;

    const item = {
      id: items.length ? items[items.length - 1].id + 1 : 1,
      course: newItem.trim(),
      completed: false,
    };

    setItems([...items, item]);
    setNewItem("");
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleToggle = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  };

  const filteredItems = items.filter((item) =>
    item.course.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="App">
      <Home />

      <AddItems
        newItem={newItem}
        setNewItem={setNewItem}
        addItem={addItem}
        search={search}
        setSearch={setSearch}
      />

      <Content
        items={filteredItems}
        handleToggle={handleToggle}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default App;
