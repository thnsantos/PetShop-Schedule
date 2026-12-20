const removeButtons = document.querySelectorAll(".remove-appointment");

function bindRemoveButton(button) {
  button.addEventListener("click", () => {
    button.closest("li").remove();
  });
}

removeButtons.forEach(bindRemoveButton);

const newAppointmentButton = document.querySelector("#new-appointment-button");
const appointmentDialog = document.querySelector("#appointment-dialog");
const appointmentForm = document.querySelector("#appointment-form");
const closeDialogButton = document.querySelector(".appointment-dialog-close");
const scheduleDateInput = document.querySelector("#schedule-date");

newAppointmentButton.addEventListener("click", () => {
  const appointmentDateInput = appointmentForm.elements.date;
  appointmentDateInput.value = scheduleDateInput.value;
  appointmentDialog.showModal();
});

closeDialogButton.addEventListener("click", () => {
  appointmentDialog.close();
});

appointmentDialog.addEventListener("click", (event) => {
  if (event.target === appointmentDialog) {
    appointmentDialog.close();
  }
});

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(appointmentForm);
  const pet = formData.get("pet").trim();
  const owner = formData.get("owner").trim();
  const service = formData.get("service").trim();
  const time = formData.get("time");
  const hour = Number(time.split(":")[0]);

  let period = "night";

  if (hour < 13) {
    period = "morning";
  } else if (hour < 19) {
    period = "afternoon";
  }

  const periodSection = document.querySelector(`[data-period="${period}"]`);
  const appointmentsList = periodSection.querySelector(".appointments");
  const appointment = document.createElement("li");

  const timeElement = document.createElement("time");
  timeElement.dateTime = time;
  timeElement.textContent = time;

  const customer = document.createElement("span");
  customer.className = "appointment-customer";

  const petElement = document.createElement("strong");
  petElement.textContent = pet;

  const ownerElement = document.createElement("span");
  ownerElement.textContent = `/ ${owner}`;

  customer.append(petElement, ownerElement);

  const serviceElement = document.createElement("span");
  serviceElement.className = "appointment-service";
  serviceElement.textContent = service;

  const removeButton = document.createElement("button");
  removeButton.className = "remove-appointment";
  removeButton.type = "button";
  removeButton.textContent = "Remover agendamento";
  bindRemoveButton(removeButton);

  appointment.append(timeElement, customer, serviceElement, removeButton);
  appointmentsList.append(appointment);

  appointmentForm.reset();
  appointmentDialog.close();
});
