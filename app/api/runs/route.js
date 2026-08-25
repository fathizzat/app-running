import { prisma } from "@/lib/prisma";

const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);

export async function GET() {
  if (!isDatabaseConfigured) {
    return new Response(JSON.stringify({ error: "DATABASE_URL belum dikonfigurasi" }), { status: 500 });
  }

  const runs = await prisma.run.findMany({
    orderBy: { date: "desc" },
  });
  return new Response(JSON.stringify(runs), { status: 200 });
}

export async function POST(request) {
  if (!isDatabaseConfigured) {
    return new Response(JSON.stringify({ error: "DATABASE_URL belum dikonfigurasi" }), { status: 500 });
  }

  const body = await request.json();
  const { date, distance, duration, notes, imageUrl } = body;
  const pace = calculatePace(distance, duration);

  const run = await prisma.run.create({
    data: {
      date: new Date(date),
      distance: Number(distance),
      duration: Number(duration),
      pace,
      notes: notes || null,
      imageUrl: imageUrl || null,
    },
  });

  return new Response(JSON.stringify(run), { status: 201 });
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
