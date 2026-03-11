const labelNewTicket = document.querySelector("#lbl-new-ticket");
const btnNewTicket = document.querySelector("button");

async function getLastTicked() {
  const lastTicked = await fetch("http://localhost:3000/api/ticket/last").then(
    (r) => r.json(),
  );

  labelNewTicket.innerText = `Ticket ${lastTicked}`;
}

const createNewTicket = async () => {
  const newTicket = await fetch("http://localhost:3000/api/ticket", {
    method: "POST",
  }).then((r) => r.json());
  labelNewTicket.innerText = `Ticket ${newTicket}`;
};

btnNewTicket.addEventListener("click", createNewTicket);

getLastTicked();
