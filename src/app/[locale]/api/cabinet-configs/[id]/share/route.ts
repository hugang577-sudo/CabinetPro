import { auth } from '@clerk/nextjs/server';
import { and, eq } from 'drizzle-orm';
import { NextResponse } from 'next/server';
import { db } from '@/libs/DB';
import { cabinetConfigSchema } from '@/models/Schema';

type RouteParams = { params: Promise<{ id: string }> };

export const POST = async (_request: Request, context: RouteParams) => {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  const configs = await db
    .select()
    .from(cabinetConfigSchema)
    .where(and(eq(cabinetConfigSchema.id, Number(id)), eq(cabinetConfigSchema.userId, userId)));

  if (configs.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const [existing] = configs;
  if (!existing) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const shareToken = existing.shareToken ?? crypto.randomUUID().replaceAll('-', '').slice(0, 16);

  await db
    .update(cabinetConfigSchema)
    .set({ isPublic: true, shareToken })
    .where(eq(cabinetConfigSchema.id, Number(id)));

  return NextResponse.json({ shareToken, id: Number(id) });
};

export const GET = async (_request: Request, context: RouteParams) => {
  const { id } = await context.params;

  const configs = await db
    .select()
    .from(cabinetConfigSchema)
    .where(and(eq(cabinetConfigSchema.id, Number(id)), eq(cabinetConfigSchema.isPublic, true)));

  if (configs.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const [config] = configs;
  if (!config) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json({
    name: config.name,
    width: config.width,
    height: config.height,
    depth: config.depth,
    material: config.material,
    colorHex: config.colorHex,
    finishType: config.finishType,
    doorStyle: config.doorStyle,
    doorCount: config.doorCount,
    shelves: config.shelves,
    panelThickness: config.panelThickness,
  });
};
