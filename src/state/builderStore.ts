
import { create } from "zustand";
import { arrayMove } from "@dnd-kit/sortable";

import type { BuilderBlock, BlockType } from "../types/block";

interface BuilderState {
  blocks: BuilderBlock[];
  selectedBlockId: string | null;
  addBlock: (type: BlockType) => void;
  removeBlock: (id: string) => void;
  selectBlock: (id: string | null) => void;
  updateBlock: (
    id: string,
    updater: (block: BuilderBlock) => BuilderBlock
  ) => void;
  reorderBlocks: (activeId: string, overId: string) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  blocks: [],
  selectedBlockId: null,

  // Add a new block with default values.
  addBlock: (type) =>
    set((state) => {
      const id = crypto.randomUUID();

      const newBlock: BuilderBlock =
        type === "text"
          ? {
              id,
              type: "text",
              content: "New Text",
              color: "#333333",
              fontSize: 18,
              textAlign: "left",
            }
          : type === "button"
            ? {
                id,
                type: "button",
                content: "Click Me",
                backgroundColor: "#2563eb",
                color: "#ffffff",
              }
            : {
                id,
                type: "image",
                src: "https://placehold.co/300x150",
                alt: "Placeholder image",
                width: 300,
              };

      return {
        blocks: [...state.blocks, newBlock],
        selectedBlockId: id,
      };
    }),

  removeBlock: (id) =>
    set((state) => ({
      blocks: state.blocks.filter((block) => block.id !== id),
      selectedBlockId:
        state.selectedBlockId === id ? null : state.selectedBlockId,
    })),

  selectBlock: (id) => set({ selectedBlockId: id }),

  // Update one block.
  updateBlock: (id, updater) =>
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.id === id ? updater(block) : block
      ),
    })),

  // Move a block to a new position.
  reorderBlocks: (activeId, overId) =>
    set((state) => {
      const oldIndex = state.blocks.findIndex(
        (block) => block.id === activeId
      );
      const newIndex = state.blocks.findIndex(
        (block) => block.id === overId
      );

      if (oldIndex === -1 || newIndex === -1) return state;

      return {
        blocks: arrayMove(state.blocks, oldIndex, newIndex),
      };
    }),
}));
