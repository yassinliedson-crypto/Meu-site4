import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const info = await prisma.salonInfo.findUnique({ where: { id: "singleton" } });
  return NextResponse.json(info);
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Sem permissão." }, { status: 403 });
  }
  const body = await req.json();
  const updated = await prisma.salonInfo.update({
    where: { id: "singleton" },
    data: body,
  });
  return NextResponse.json(updated);
}
