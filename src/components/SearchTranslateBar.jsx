import { useGlobal } from "../components/Context/GlobalContext";

export default function SearchTranslateBar() {
  const { searchQuery, setSearchQuery, language, toggleLanguage } = useGlobal();

  return (
    <div style={{ display: "flex", gap: "10px", margin: "10px" }}>
      <input
        type="text"
        placeholder={language === "en" ? "Search..." : "खोजें..."}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{ padding: "10px", fontSize: "18px", width: "250px" }}
      />
      <button style={{ padding: "10px 20px", fontSize: "18px" }}>🔍</button>
      <button onClick={toggleLanguage} style={{ padding: "10px 20px", fontSize: "18px" }}>
        {language === "en" ? "English → Hindi" : "Hindi → English"}
      </button>
    </div>
  );
}
