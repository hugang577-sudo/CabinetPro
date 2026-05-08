import { auth } from '@clerk/nextjs/server';
import { desc, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import * as z from 'zod';
import { db } from '@/libs/DB';
import { cabinetConfigSchema } from '@/models/Schema';
import { CabinetConfigValidation } from '@/validations/CabinetConfigValidation';

export const GET = async () => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const configs = await db
    .select({
      id: cabinetConfigSchema.id,
      name: cabinetConfigSchema.name,
      updatedAt: cabinetConfigSchema.updatedAt,
    })
    .from(cabinetConfigSchema)
    .where(eq(cabinetConfigSchema.userId, userId))
    .orderBy(desc(cabinetConfigSchema.updatedAt));

  return NextResponse.json(configs);
};

export const POST = async (request: Request) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const json = await request.json();
  const parse = CabinetConfigValidation.safeParse(json);

  if (!parse.success) {
    return NextResponse.json(z.treeifyError(parse.error), { status: 422 });
  }

  const result = await db
    .insert(cabinetConfigSchema)
    .values({
      userId,
      name: parse.data.name,
      width: parse.data.width,
      height: parse.data.height,
      depth: parse.data.depth,
      material: parse.data.material,
      colorHex: parse.data.colorHex,
      finishType: parse.data.finishType,
      doorStyle: parse.data.doorStyle,
      doorCount: parse.data.doorCount,
      shelves: parse.data.shelves,
      panelThickness: parse.data.panelThickness,
    })
    .returning();

  return NextResponse.json(result[0], { status: 201 });
};
