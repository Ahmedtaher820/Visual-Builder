
import { z } from "zod";

// Allow only HTTP and HTTPS image URLs.
const safeUrl = z
  .string()
  .url()
  .refine((value) => {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }, "Only HTTP and HTTPS URLs are allowed");

// Validate text blocks.
const textBlockSchema = z
  .object({
    id: z.string().min(1).max(100),
    type: z.literal("text"),
    content: z.string().max(5000),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    fontSize: z.number().min(8).max(96),
    textAlign: z.enum(["left", "center", "right"]).default("left"),
  })
  .strict();

// Validate button blocks.
const buttonBlockSchema = z
  .object({
    id: z.string().min(1).max(100),
    type: z.literal("button"),
    content: z.string().max(500),
    backgroundColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  })
  .strict();

// Validate image blocks.
const imageBlockSchema = z
  .object({
    id: z.string().min(1).max(100),
    type: z.literal("image"),
    src: safeUrl,
    alt: z.string().max(300),
    width: z.number().min(1).max(2000),
  })
  .strict();

// Validate supported block types.
const blockSchema = z.discriminatedUnion("type", [
  textBlockSchema,
  buttonBlockSchema,
  imageBlockSchema,
]);

// Validate the complete layout.
export const layoutSchema = z
  .object({
    version: z.literal(1),
    blocks: z.array(blockSchema).max(500),
  })
  .strict()
  .superRefine((layout, ctx) => {
    const ids = new Set<string>();

    layout.blocks.forEach((block, index) => {
      if (ids.has(block.id)) {
        ctx.addIssue({
          code: "custom",
          message: "Duplicate block ID",
          path: ["blocks", index, "id"],
        });
      }

      ids.add(block.id);
    });
  });

export type LayoutData = z.infer<typeof layoutSchema>;
