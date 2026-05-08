import * as z from 'zod';

export const CabinetConfigValidation = z.object({
  name: z.string().min(1).max(256),
  width: z.number().min(300).max(3000),
  height: z.number().min(500).max(3000),
  depth: z.number().min(200).max(1000),
  material: z.enum([
    'solid_oak',
    'solid_walnut',
    'solid_cherry',
    'solid_maple',
    'plywood_birch',
    'plywood_oak',
    'mdf',
  ]),
  colorHex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  finishType: z.enum(['matte', 'satin', 'gloss', 'natural_oil']),
  doorStyle: z.enum(['glass_door', 'solid_door', 'open_shelf', 'half_glass']),
  doorCount: z.number().int().min(0).max(4),
  shelves: z.array(z.number().min(0).max(1)).max(10),
  panelThickness: z.number().min(12).max(30),
  isPublic: z.boolean().optional(),
});

export type CabinetConfigInput = z.infer<typeof CabinetConfigValidation>;
