import { Router, Request, Response, NextFunction } from "express";
import { prisma } from "../db";
import { tripInputSchema, tripUpdateSchema } from "../validation";
import { ZodError } from "zod";

export const tripsRouter = Router();

function getParamId(req: Request): string {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
}

function handleError(error: unknown, res: Response) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      error: "Validation failed",
      details: error.flatten().fieldErrors,
    });
  }

  console.error(error);
  return res.status(500).json({ error: "Internal server error" });
}

tripsRouter.get("/summary", async (_req: Request, res: Response) => {
  try {
    const [totalTrips, distanceAggregate, memorableTrips] = await Promise.all([
      prisma.trip.count(),
      prisma.trip.aggregate({ _sum: { distance: true } }),
      prisma.trip.count({ where: { isMemorable: true } }),
    ]);

    res.json({
      totalTrips,
      totalDistance: distanceAggregate._sum.distance ?? 0,
      memorableTrips,
    });
  } catch (error) {
    handleError(error, res);
  }
});

tripsRouter.get("/", async (req: Request, res: Response) => {
  try {
    const memorable = req.query.memorable;

    const where =
      memorable === "true"
        ? { isMemorable: true }
        : memorable === "false"
          ? { isMemorable: false }
          : undefined;

    const trips = await prisma.trip.findMany({
      where,
      orderBy: { startTime: "desc" },
    });

    res.json(trips);
  } catch (error) {
    handleError(error, res);
  }
});

tripsRouter.get("/:id", async (req: Request, res: Response) => {
  try {
    const trip = await prisma.trip.findUnique({ where: { id: getParamId(req) } });

    if (!trip) {
      return res.status(404).json({ error: "Trip not found" });
    }

    res.json(trip);
  } catch (error) {
    handleError(error, res);
  }
});

tripsRouter.post("/", async (req: Request, res: Response) => {
  try {
    const data = tripInputSchema.parse(req.body);

    const trip = await prisma.trip.create({
      data: {
        startLocation: data.startLocation,
        endLocation: data.endLocation,
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
        distance: data.distance,
        notes: data.notes,
        isMemorable: data.isMemorable ?? false,
      },
    });

    res.status(201).json(trip);
  } catch (error) {
    handleError(error, res);
  }
});

tripsRouter.patch("/:id", async (req: Request, res: Response) => {
  try {
    const data = tripUpdateSchema.parse(req.body);

    const existing = await prisma.trip.findUnique({ where: { id: getParamId(req) } });
    if (!existing) {
      return res.status(404).json({ error: "Trip not found" });
    }

    const trip = await prisma.trip.update({
      where: { id: getParamId(req) },
      data: {
        ...(data.startLocation !== undefined && { startLocation: data.startLocation }),
        ...(data.endLocation !== undefined && { endLocation: data.endLocation }),
        ...(data.startTime !== undefined && { startTime: new Date(data.startTime) }),
        ...(data.endTime !== undefined && { endTime: new Date(data.endTime) }),
        ...(data.distance !== undefined && { distance: data.distance }),
        ...(data.notes !== undefined && { notes: data.notes }),
        ...(data.isMemorable !== undefined && { isMemorable: data.isMemorable }),
      },
    });

    res.json(trip);
  } catch (error) {
    handleError(error, res);
  }
});

tripsRouter.delete("/:id", async (req: Request, res: Response) => {
  try {
    const existing = await prisma.trip.findUnique({ where: { id: getParamId(req) } });
    if (!existing) {
      return res.status(404).json({ error: "Trip not found" });
    }

    await prisma.trip.delete({ where: { id: getParamId(req) } });
    res.status(204).send();
  } catch (error) {
    handleError(error, res);
  }
});

tripsRouter.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  handleError(error, res);
});
