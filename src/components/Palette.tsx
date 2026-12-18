
import { useDraggable } from "@dnd-kit/core";
import type { BlockType } from "../types/block";

// Available block types.
const elements: {
  type: BlockType;
  label: string;
  icon: string;
}[] = [
  { type: "text", label: "Text", icon: "T" },
  { type: "button", label: "Button", icon: "▢" },
  { type: "image", label: "Image", icon: "▧" },
];

export default function Palette() {
  return (
    <aside className="palette">
      <h3 className="palette-title">Elements</h3>

      <div className="palette-items">
        {elements.map((element) => (
          <PaletteItem key={element.type} {...element} />
        ))}
      </div>
    </aside>
  );
}

interface PaletteItemProps {
  type: BlockType;
  label: string;
  icon: string;
}

function PaletteItem({ type, label, icon }: PaletteItemProps) {
  // Make palette items draggable.
  const {
    attributes,
    listeners,
    setNodeRef,
    isDragging,
  } = useDraggable({
    id: `palette-${type}`,
    data: {
      type: "palette",
      blockType: type,
    },
  });

  return (
    <button
      ref={setNodeRef}
      type="button"
      className="palette-item"
      {...attributes}
      {...listeners}
      style={{
        opacity: isDragging ? 0.5 : 1,
        touchAction: "none",
      }}
    >
      <span className="palette-item-icon">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
