import { useCallback } from "react";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { useBuilderStore } from "../state/builderStore";
import Block from "./Block";
import { useShallow } from "zustand/shallow";

export default function Canvas() {
  const blocks = useBuilderStore((state) => state.blocks);
  const selectedBlockId = useBuilderStore((state) => state.selectedBlockId);
  const selectBlock = useBuilderStore((state) => state.selectBlock);
  const removeBlock = useBuilderStore((state) => state.removeBlock);

  // Keep block IDs stable when the blocks array has not changed.

  const blockIds = useBuilderStore(
    useShallow((state) => {
      return state.blocks.map((block) => block.id);
    }),
  );
  // Keep event handlers stable for memoized blocks.
  const handleSelect = useCallback(
    (id: string) => {
      selectBlock(id);
    },
    [selectBlock],
  );

  const handleDelete = useCallback(
    (id: string) => {
      removeBlock(id);
    },
    [removeBlock],
  );

  // Make the canvas a drop area.
  const { setNodeRef, isOver } = useDroppable({
    id: "canvas-drop-area",
    data: { type: "canvas" },
  });

  return (
    <main
      ref={setNodeRef}
      className="canvas"
      style={{ backgroundColor: isOver ? "#eff6ff" : undefined }}
    >
      <h3>Canvas</h3>

      {/* Show a message when the canvas is empty. */}
      {blocks.length === 0 ? (
        <div className="empty-state">Drag elements here</div>
      ) : (
        // Allow blocks to be reordered.
        <SortableContext
          items={blockIds}
          strategy={verticalListSortingStrategy}
        >
          {blocks.map((block) => (
            <Block
              key={block.id}
              block={block}
              selected={selectedBlockId === block.id}
              onSelect={handleSelect}
              onDelete={handleDelete}
            />
          ))}
        </SortableContext>
      )}
    </main>
  );
}
