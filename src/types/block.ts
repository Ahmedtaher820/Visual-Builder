
export type BlockType = "text" | "button" | "image";

export interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface TextBlock extends BaseBlock {
  type: "text";
  content: string;
  color: string;
  fontSize: number;
  textAlign: "left" | "center" | "right";
}

export interface ButtonBlock extends BaseBlock {
  type: "button";
  content: string;
  backgroundColor: string;
  color: string;
}

export interface ImageBlock extends BaseBlock {
  type: "image";
  src: string;
  alt: string;
  width: number;
}

export type BuilderBlock = TextBlock | ButtonBlock | ImageBlock;
