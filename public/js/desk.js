const labelPendingTickets = document.getElementById("lbl-pending");
const labelHeader = document.querySelector("h1");
const alertNoTickets = document.querySelector(".alert");
const btnCheck = document.getElementById("btn-check");
const btnFinish = document.getElementById("btn-finish");
const labelCurrentTicket = document.querySelector("small");

const deskParams = new URLSearchParams(window.location.search);
let workingTicket = null;

if (!deskParams.has("escritorio")) {
  window.location.href = "/";
  throw new Error("El escritorio es necesario");
}

const desk = deskParams.get("escritorio");
labelHeader.innerText = `${desk}`;

const checkTicket = (currentTicket = 0) => {
  if (currentTicket === 0) {
    alertNoTickets.classList.remove("d-none");
    return;
  }

  alertNoTickets.classList.add("d-none");
  labelPendingTickets.innerText = `Ticket ${currentTicket}`;
};

async function getPendingTickets() {
  const pendingTickets = await fetch(
    "http://localhost:3000/api/ticket/last",
  ).then((r) => r.json());

  checkTicket(pendingTickets);
}

const onTicket = async () => {
  await onFinishTicket();
  const { status, ticket, message } = await fetch(
    `http://localhost:3000/api/ticket/draw/${desk}`,
  ).then((r) => r.json());

  if (status === "error") {
    labelCurrentTicket.innerText = message;
    return;
  }

  workingTicket = ticket;
  labelCurrentTicket.innerText = ticket?.number;
};

async function onFinishTicket() {
  if (!workingTicket) return;
  const { status } = await fetch(
    `http://localhost:3000/api/ticket/done/${workingTicket.id}`,
    {
      method: "PUT",
    },
  ).then((r) => r.json());

  if (status === "ok") {
    workingTicket = null;
    labelCurrentTicket.innerText = "Nadie";
  }
}

function connectToWebSockets() {
  const socket = new WebSocket("ws://localhost:3000/ws");

  socket.onmessage = (event) => {
    const { type, payload } = JSON.parse(event.data);
    if (type !== "on-ticked-last-change") return;
    checkTicket(payload);
  };

  socket.onclose = (event) => {
    console.log("Connection closed");
    setTimeout(() => {
      console.log("retrying to connect");
      connectToWebSockets();
    }, 1500);
  };

  socket.onopen = (event) => {
    console.log("Connected");
  };
}

// listeners
btnCheck.addEventListener("click", onTicket);
btnFinish.addEventListener("click", onFinishTicket);

getPendingTickets();
connectToWebSockets();
