import { auth } from '@clerk/nextjs/server';
import { and, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import * as z from 'zod';
import { db } from '@/libs/DB';
import { cabinetConfigSchema } from '@/models/Schema';
import { CabinetConfigValidation } from '@/validations/CabinetConfigValidation';

type RouteParams = { params: Promise<{ id: string }> };

export const GET = async (_request: Request, context: RouteParams) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const config = await db
    .select()
    .from(cabinetConfigSchema)
    .where(and(eq(cabinetConfigSchema.id, Number(id)), eq(cabinetConfigSchema.userId, userId)));

  if (config.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(config[0]);
};

export const PUT = async (request: Request, context: RouteParams) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const json = await request.json();
  const parse = CabinetConfigValidation.safeParse(json);

  if (!parse.success) {
    return NextResponse.json(z.treeifyError(parse.error), { status: 422 });
  }

  const result = await db
    .update(cabinetConfigSchema)
    .set({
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
    .where(and(eq(cabinetConfigSchema.id, Number(id)), eq(cabinetConfigSchema.userId, userId)))
    .returning();

  if (result.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(result[0]);
};

export const DELETE = async (_request: Request, context: RouteParams) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const result = await db
    .delete(cabinetConfigSchema)
    .where(and(eq(cabinetConfigSchema.id, Number(id)), eq(cabinetConfigSchema.userId, userId)))
    .returning();

  if (result.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
};
