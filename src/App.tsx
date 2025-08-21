import { useHealthQuery } from "./utils/api";

export default function App() {
  const { data, isLoading, isError } = useHealthQuery();

  return (
    <div style={{ fontFamily: "system-ui, Arial", padding: 24 }}>
      <h1>Shop Frontend</h1>
      <p>Day 1 sanity check:</p>
      {isLoading && <p>Checking backend…</p>}
      {isError && <p style={{ color: "crimson" }}>Backend not reachable.</p>}
      {data && (
        <pre
          style={{
            background: "#f6f8fa",
            padding: 12,
            borderRadius: 8,
            lineHeight: 1.4,
          }}
        >
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}
