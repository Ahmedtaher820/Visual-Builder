
import { useBuilderStore } from "../state/builderStore";

export function useBuilder() {
  const blocks = useBuilderStore((state) => state.blocks);
  const selectedBlockId = useBuilderStore(
    (state) => state.selectedBlockId
  );

  // Get the currently selected block.
  const selectedBlock = blocks.find(
    (block) => block.id === selectedBlockId
  );

  const addBlock = useBuilderStore((state) => state.addBlock);
  const removeBlock = useBuilderStore((state) => state.removeBlock);
  const selectBlock = useBuilderStore((state) => state.selectBlock);
  const updateBlock = useBuilderStore((state) => state.updateBlock);
  const reorderBlocks = useBuilderStore((state) => state.reorderBlocks);

  return {
    blocks,
    selectedBlockId,
    selectedBlock,
    addBlock,
    removeBlock,
    selectBlock,
    updateBlock,
    reorderBlocks,
  };
}
