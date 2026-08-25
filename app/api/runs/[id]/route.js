import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  const body = await request.json();
  const { date, distance, duration, notes, imageUrl } = body;
  const { id } = await params;
  const run = await prisma.run.update({
    where: { id: Number(id) },
    data: {
      date: new Date(date),
      distance: Number(distance),
      duration: Number(duration),
      pace: calculatePace(distance, duration),
      notes: notes || null,
      ...(imageUrl !== undefined ? { imageUrl: imageUrl || null } : {}),
    },
  });
  return new Response(JSON.stringify(run), { status: 200 });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  await prisma.run.delete({
    where: { id: Number(id) },
  });
  return new Response(null, { status: 204 });
}

function calculatePace(distance, duration) {
  const km = Number(distance);
  const mins = Number(duration);
  if (!km || !mins) return "-";
  const pace = mins / km;
  const paceMinutes = Math.floor(pace);
  const paceSeconds = Math.round((pace - paceMinutes) * 60);
  return `${paceMinutes}:${paceSeconds.toString().padStart(2, "0")} /km`;
}
