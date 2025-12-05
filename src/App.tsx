import { useEffect, useState } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";

const EDITOR_URL = "https://editor.biblessia.com";

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      // 보안상 origin 체크 (추천)
      if (event.origin !== "https://editor.biblessia.com") return;
      if (!event.data || typeof event.data !== "object") return;

      const { type, url } = event.data as { type?: string; url?: string };

      if (type === "OPEN_EXTERNAL" && typeof url === "string") {
        try {
          await openUrl(url);
        } catch (err) {
          console.error("Failed to open external link:", err);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0, // top:0, right:0, bottom:0, left:0
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        overflow: "hidden",
        backgroundColor: "#F4F2EE",
      }}
    >
      {!loaded && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="spinner" />
        </div>
      )}

      <iframe
        src={EDITOR_URL}
        title="Biblessia Editor"
        style={{
          border: "none",
          width: "100%",
          height: "100%",
        }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

export default App;
