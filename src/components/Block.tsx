
import { memo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import type { BuilderBlock } from "../types/block";

interface BlockProps {
  block: BuilderBlock;
  selected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

// Allow only HTTP and HTTPS URLs.
function isSafeUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function Block({ block, selected, onSelect, onDelete }: BlockProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: block.id,
    data: { type: "sortable" },
  });

  return (
    <div
      ref={setNodeRef}
      className={`canvas-block ${selected ? "selected" : ""} ${
        isDragging ? "dragging" : ""
      }`}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      onClick={() => onSelect(block.id)}
    >
      <div className="block-actions">
        {/* Drag handle */}
        <button
          type="button"
          className="drag-handle"
          {...attributes}
          {...listeners}
          aria-label="Drag block"
          style={{ touchAction: "none", cursor: "grab" }}
        >
          ⠿
        </button>

        {/* Delete block */}
        <button
          type="button"
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(block.id);
          }}
          aria-label="Delete block"
        >
          ×
        </button>
      </div>

      {/* Display block content */}
      {block.type === "text" && (
        <p
          style={{
            color: block.color,
            fontSize: block.fontSize,
            textAlign: block.textAlign,
          }}
        >
          {block.content}
        </p>
      )}

      {block.type === "button" && (
        <button
          type="button"
          style={{
            backgroundColor: block.backgroundColor,
            color: block.color,
            padding: "10px 20px",
            border: "none",
          }}
        >
          {block.content}
        </button>
      )}

      {block.type === "image" && isSafeUrl(block.src) && (
        <img src={block.src} alt={block.alt} style={{ width: "100%" }} />
      )}
    </div>
  );
}

// Avoid unnecessary renders.
export default memo(Block);
