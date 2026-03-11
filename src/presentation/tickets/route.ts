import { Router } from "express";
import { TicketController } from "./controller";

export class TicketRoute {
  static get routes(): Router {
    const router = Router();
    const controller = new TicketController();

    router.get("/", controller.getTickets);
    router.get("/last", controller.lastTicked);
    router.get("/pending", controller.pendingTickets);
    router.get("/working-on", controller.workingOn);

    router.post("/", controller.createTicket);
    router.get("/draw/:desk", controller.drawTicket);
    router.put("/done/:ticketId", controller.tickedDone);

    return router;
  }
}
