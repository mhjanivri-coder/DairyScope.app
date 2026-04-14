
import React from "react";

export default function App() {
  const sidebarView = "dashboard";

  return (
    <div>
      {sidebarView === "dashboard" && (
        <>
          <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr]">
            <div>Dashboard Loaded Successfully</div>
          </div>
        </>
      )}
    </div>
  );
}
