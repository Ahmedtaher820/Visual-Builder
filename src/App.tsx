
import { useCallback, useEffect } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";

import "./App.css";

import { useBuilderStore } from "./state/builderStore";

import Palette from "./components/Palette";
import Canvas from "./components/Canvas";
import PropertiesPanel from "./components/PropertiesPanel";
import Toolbar from "./components/Toolbar";

import { loadLayout } from "./utils/serialize";

export default function App() {
  const addBlock = useBuilderStore((state) => state.addBlock);
  const reorderBlocks = useBuilderStore((state) => state.reorderBlocks);

  // Load saved layout on startup.
  useEffect(() => {
    try {
      loadLayout();
    } catch {
      // Start with an empty canvas if no valid layout exists.
    }
  }, []);

  // Enable mouse drag and drop.
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  );

  // Handle adding and moving blocks.
  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over) return;

      if (active.data.current?.type === "palette") {
        if (
          over.data.current?.type === "canvas" ||
          over.data.current?.type === "sortable"
        ) {
          addBlock(active.data.current.blockType);
        }
      } else if (active.id !== over.id) {
        reorderBlocks(String(active.id), String(over.id));
      }
    },
    [addBlock, reorderBlocks],
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="builder">
        <Toolbar />

        <div className="builder-layout">
          <Palette />
          <Canvas />
          <PropertiesPanel />
        </div>
      </div>
    </DndContext>
  );
}
