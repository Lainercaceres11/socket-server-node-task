import { Request, Response } from "express";
import { TicketService } from "../../services/ticket-service";

export class TicketController {
  constructor(public readonly ticketService = new TicketService()) {}

  public getTickets = async (req: Request, res: Response) => {
    res.json(this.ticketService.tickets);
  };

  public lastTicked = async (req: Request, res: Response) => {
    res.json(this.ticketService.getLastTicket);
  };

  public pendingTickets = async (req: Request, res: Response) => {
    res.json(this.ticketService.getPendingTickets);
  };

  public createTicket = async (req: Request, res: Response) => {
    res.status(201).json(this.ticketService.createTicket());
  };

  public drawTicket = async (req: Request, res: Response) => {
    const { desk } = req.params;
    res.json(this.ticketService.drawTicket(desk));
  };

  public tickedDone = async (req: Request, res: Response) => {
    const { ticketId } = req.params;
    res.json(this.ticketService.onFinishTicket(ticketId));
  };

  public workingOn = async (req: Request, res: Response) => {
    res.json(this.ticketService.getWorkingOnTickets);
  };
}
