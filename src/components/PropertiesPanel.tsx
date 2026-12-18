
import { useBuilder } from "../hooks/useBuilder";

export default function PropertiesPanel() {
  const { selectedBlock, updateBlock } = useBuilder();

  // Update the selected block.
  const update = (field: string, value: string | number) => {
    if (!selectedBlock) return;

    updateBlock(selectedBlock.id, (block) => ({
      ...block,
      [field]: value,
    }));
  };

  // Show an empty message when nothing is selected.
  if (!selectedBlock) {
    return (
      <aside className="panel properties-panel">
        <h3>Properties</h3>
        <div className="empty-properties">
          Select a block to edit its properties.
        </div>
      </aside>
    );
  }

  return (
    <aside className="panel properties-panel">
      <h3>Properties</h3>

      <div className="property-group">
        <label>Block Type</label>
        <input value={selectedBlock.type} disabled />
      </div>

      {/* Text block properties. */}
      {selectedBlock.type === "text" && (
        <>
          <div className="property-group">
            <label>Content</label>
            <textarea
              value={selectedBlock.content}
              onChange={(e) => update("content", e.target.value)}
            />
          </div>

          <div className="property-group">
            <label>Text Color</label>
            <input
              type="color"
              value={selectedBlock.color}
              onChange={(e) => update("color", e.target.value)}
            />
          </div>

          <div className="property-group">
            <label>Font Size</label>
            <input
              type="number"
              min={8}
              max={96}
              value={selectedBlock.fontSize}
              onChange={(e) =>
                update(
                  "fontSize",
                  Math.min(96, Math.max(8, Number(e.target.value) || 8)),
                )
              }
            />
          </div>

          <div className="property-group">
            <label>Alignment</label>
            <select
              value={selectedBlock.textAlign}
              onChange={(e) =>
                update("textAlign", e.target.value)
              }
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </>
      )}

      {/* Button block properties. */}
      {selectedBlock.type === "button" && (
        <>
          <div className="property-group">
            <label>Button Text</label>
            <input
              value={selectedBlock.content}
              onChange={(e) => update("content", e.target.value)}
            />
          </div>

          <div className="property-group">
            <label>Background Color</label>
            <input
              type="color"
              value={selectedBlock.backgroundColor}
              onChange={(e) => update("backgroundColor", e.target.value)}
            />
          </div>

          <div className="property-group">
            <label>Text Color</label>
            <input
              type="color"
              value={selectedBlock.color}
              onChange={(e) => update("color", e.target.value)}
            />
          </div>
        </>
      )}

      {/* Image block properties. */}
      {selectedBlock.type === "image" && (
        <>
          <div className="property-group">
            <label>Image URL</label>
            <input
              type="url"
              value={selectedBlock.src}
              onChange={(e) => update("src", e.target.value)}
            />
          </div>

          <div className="property-group">
            <label>Alt Text</label>
            <input
              value={selectedBlock.alt}
              onChange={(e) => update("alt", e.target.value)}
            />
          </div>

          <div className="property-group">
            <label>Width (px)</label>
            <input
              type="number"
              min={1}
              max={2000}
              value={selectedBlock.width}
              onChange={(e) =>
                update(
                  "width",
                  Math.min(2000, Math.max(1, Number(e.target.value) || 1)),
                )
              }
            />
          </div>
        </>
      )}
    </aside>
  );
}
