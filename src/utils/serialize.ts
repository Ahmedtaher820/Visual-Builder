
import { useBuilderStore } from "../state/builderStore";
import { layoutSchema } from "./validate";
import type { LayoutData } from "./validate";

const STORAGE_KEY = "visual-builder-layout";
const MAX_FILE_SIZE = 2 * 1024 * 1024;

// Get and validate the current layout.
function getLayout(): LayoutData {
  const { blocks } = useBuilderStore.getState();

  return layoutSchema.parse({
    version: 1,
    blocks,
  });
}

// Apply validated layout to the store.
function applyLayout(layout: LayoutData) {
  useBuilderStore.setState({
    blocks: layout.blocks,
    selectedBlockId: layout.blocks[0]?.id ?? null,
  });
}

// Save layout to Local Storage.
export function saveLayout() {
  const layout = getLayout();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
}

// Load saved layout.
export function loadLayout() {
  const savedLayout = localStorage.getItem(STORAGE_KEY);

  if (!savedLayout) {
    throw new Error("No saved layout found");
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(savedLayout);
  } catch {
    throw new Error("Saved layout contains invalid JSON");
  }

  const result = layoutSchema.safeParse(parsed);

  if (!result.success) {
    throw new Error("Saved layout is invalid");
  }

  applyLayout(result.data);
}

// Export layout as JSON.
export function exportLayout() {
  const layout = getLayout();

  const blob = new Blob([JSON.stringify(layout, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "builder-layout.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Import and validate a JSON file.
export async function importLayout(file: File) {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File is too large (max 2MB)");
  }

  if (!file.name.toLowerCase().endsWith(".json")) {
    throw new Error("Please select a JSON file");
  }

  const content = await file.text();

  let parsed: unknown;

  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("Invalid JSON file");
  }

  const result = layoutSchema.safeParse(parsed);

  if (!result.success) {
    throw new Error(
      result.error.issues[0]?.message ?? "Invalid layout data",
    );
  }

  applyLayout(result.data);
}
