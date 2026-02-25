export default function Dropdown({ items }) {
  return (
    <div className="dropdown">
      {items.map((i) => (
        <div key={i}>{i}</div>
      ))}
    </div>
  );
}