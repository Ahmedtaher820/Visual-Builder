
import { useRef, useState } from "react";
import type { ChangeEvent } from "react";

import {
  saveLayout,
  loadLayout,
  exportLayout,
  importLayout,
} from "../utils/serialize";

export default function Toolbar() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  // Save the current layout.
  const handleSave = () => {
    try {
      saveLayout();
      setMessage("Layout saved successfully");
    } catch {
      setMessage("Could not save layout");
    }
  };

  // Load the saved layout.
  const handleLoad = () => {
    try {
      loadLayout();
      setMessage("Layout loaded successfully");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not load layout"
      );
    }
  };

  // Export layout as JSON.
  const handleExport = () => {
    try {
      exportLayout();
      setMessage("JSON exported successfully");
    } catch {
      setMessage("Could not export layout");
    }
  };

  // Import a JSON file.
  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    try {
      await importLayout(file);
      setMessage("Layout imported successfully");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not import layout"
      );
    } finally {
      event.target.value = "";
    }
  };

  return (
    <header className="toolbar">
      <h2>Visual Builder</h2>

      <div className="toolbar-actions">
        <button onClick={handleSave}>Save</button>
        <button onClick={handleLoad}>Load</button>
        <button onClick={handleExport}>Export JSON</button>

        <button onClick={() => fileInputRef.current?.click()}>
          Import JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={handleImport}
        />
      </div>

      {message && <span role="status">{message}</span>}
    </header>
  );
}
