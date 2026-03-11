import { UuidAdapter } from "../config/uuid-adapter";
import type { Ticket } from "../domain/interfaces/ticket";
import { WssService } from "./wss.service";

export class TicketService {
  constructor(
    private readonly wssService: WssService = WssService.getInstance(),
  ) {}
  public tickets: Ticket[] = [
    {
      id: UuidAdapter.uuid(),
      number: 1,
      createdAt: new Date(),
      done: false,
    },
    {
      id: UuidAdapter.uuid(),
      number: 2,
      createdAt: new Date(),
      done: false,
    },
    {
      id: UuidAdapter.uuid(),
      number: 3,
      createdAt: new Date(),
      done: false,
    },
    {
      id: UuidAdapter.uuid(),
      number: 4,
      createdAt: new Date(),
      done: false,
    },
    {
      id: UuidAdapter.uuid(),
      number: 5,
      createdAt: new Date(),
      done: false,
    },
    {
      id: UuidAdapter.uuid(),
      number: 6,
      createdAt: new Date(),
      done: false,
    },
  ];

  private readonly workingOnTickets: Ticket[] = [];

  public get getPendingTickets(): Ticket[] {
    return this.tickets.filter((ticket: Ticket) => !ticket.handleAtDesk);
  }

  public get getWorkingOnTickets(): Ticket[] {
    return this.workingOnTickets.slice(0, 4);
  }

  public get getLastTicket() {
    return this.tickets.length > 0 ? this.tickets.at(-1)!.number : 0;
  }

  public createTicket() {
    const newTicket: Ticket = {
      id: UuidAdapter.uuid(),
      number: this.getLastTicket + 1,
      createdAt: new Date(),
      handleAt: undefined,
      handleAtDesk: undefined,
      done: false,
    };
    this.onTickedLastChange();
    return this.tickets.push(newTicket);
  }

  public drawTicket(desk: string) {
    const ticket = this.tickets.find((ticket) => !ticket.handleAtDesk);
    if (!ticket)
      return { status: "error", message: "No hay tickets pendientes" };
    ticket.handleAtDesk = desk;
    ticket.handleAt = new Date();

    this.workingOnTickets.unshift({ ...ticket });
    this.onTickedLastChange();
    this.onTickedWorkingChange();
    return { status: "ok", ticket };
  }

  public onFinishTicket(id: string) {
    const ticket = this.tickets.find((ticket) => ticket.id === id);
    if (!ticket) return { status: "error", message: "Ticket no encontrado" };
    this.tickets = this.tickets.map((ticket) => {
      if (ticket.id === id) {
        ticket.done = true;
      }

      return ticket;
    });
    return { status: "ok" };
  }

  private onTickedLastChange() {
    this.wssService.sendMessage("on-ticked-last-change", this.tickets.length);
  }

  private onTickedWorkingChange() {
    this.wssService.sendMessage(
      "on-ticked-working-change",
      this.getWorkingOnTickets,
    );
  }
}
