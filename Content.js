import "./Content.css";
const Content = ({ items, handleToggle, handleDelete }) => {
  return (
    <ul>
      {items.length === 0 && <p>No items found</p>}

      {items.map((item) => (
        <li key={item.id}>
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => handleToggle(item.id)}
          />
          <span
            style={{
              textDecoration: item.completed ? "line-through" : "none",
            }}
          >
            {item.course}
          </span>
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default Content;
