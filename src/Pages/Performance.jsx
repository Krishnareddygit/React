import { useCallback, useState, memo } from "react";

const MemoizedButton = memo(({ onClick, label }) => {
  console.log(`${label} rendered`);
  return <button onClick={onClick}>{label}</button>;
});

function Performance() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");

  const increment = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) =>
      prevTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Count: {count}</h2>
      <h3>Theme: {theme}</h3>

      <MemoizedButton onClick={increment} label="Increment" />
      <br /><br />
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default Performance