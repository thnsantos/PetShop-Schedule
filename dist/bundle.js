/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/scripts/appointments.js"
/*!*************************************!*\
  !*** ./src/scripts/appointments.js ***!
  \*************************************/
() {

var removeButtons = document.querySelectorAll(".remove-appointment");
function bindRemoveButton(button) {
  button.addEventListener("click", function () {
    button.closest("li").remove();
  });
}
removeButtons.forEach(bindRemoveButton);
var newAppointmentButton = document.querySelector("#new-appointment-button");
var appointmentDialog = document.querySelector("#appointment-dialog");
var appointmentForm = document.querySelector("#appointment-form");
var closeDialogButton = document.querySelector(".appointment-dialog-close");
var scheduleDateInput = document.querySelector("#schedule-date");
newAppointmentButton.addEventListener("click", function () {
  var appointmentDateInput = appointmentForm.elements.date;
  appointmentDateInput.value = scheduleDateInput.value;
  appointmentDialog.showModal();
});
closeDialogButton.addEventListener("click", function () {
  appointmentDialog.close();
});
appointmentDialog.addEventListener("click", function (event) {
  if (event.target === appointmentDialog) {
    appointmentDialog.close();
  }
});
appointmentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  var formData = new FormData(appointmentForm);
  var pet = formData.get("pet").trim();
  var owner = formData.get("owner").trim();
  var service = formData.get("service").trim();
  var time = formData.get("time");
  var hour = Number(time.split(":")[0]);
  var period = "night";
  if (hour < 13) {
    period = "morning";
  } else if (hour < 19) {
    period = "afternoon";
  }
  var periodSection = document.querySelector("[data-period=\"".concat(period, "\"]"));
  var appointmentsList = periodSection.querySelector(".appointments");
  var appointment = document.createElement("li");
  var timeElement = document.createElement("time");
  timeElement.dateTime = time;
  timeElement.textContent = time;
  var customer = document.createElement("span");
  customer.className = "appointment-customer";
  var petElement = document.createElement("strong");
  petElement.textContent = pet;
  var ownerElement = document.createElement("span");
  ownerElement.textContent = "/ ".concat(owner);
  customer.append(petElement, ownerElement);
  var serviceElement = document.createElement("span");
  serviceElement.className = "appointment-service";
  serviceElement.textContent = service;
  var removeButton = document.createElement("button");
  removeButton.className = "remove-appointment";
  removeButton.type = "button";
  removeButton.textContent = "Remover agendamento";
  bindRemoveButton(removeButton);
  appointment.append(timeElement, customer, serviceElement, removeButton);
  appointmentsList.append(appointment);
  appointmentForm.reset();
  appointmentDialog.close();
});

/***/ },

/***/ "./src/scripts/date.picker.js"
/*!************************************!*\
  !*** ./src/scripts/date.picker.js ***!
  \************************************/
() {

// Procura no HTML o campo onde a pessoa escolhe uma data.
var datePicker = document.querySelector("#schedule-date");

// Cria um objeto com a data atual do computador.
var today = new Date();

// Pega o ano atual, por exemplo: 2026.
var year = today.getFullYear();

// Pega o mês atual. Como os meses começam em zero,
// somamos 1. Depois garantimos que tenha dois dígitos.
var month = String(today.getMonth() + 1).padStart(2, "0");

// Pega o dia do mês atual e também garante dois dígitos.
var day = String(today.getDate()).padStart(2, "0");

// Preenche o campo no formato exigido pelo HTML: ano-mês-dia.
datePicker.value = "".concat(year, "-").concat(month, "-").concat(day);

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles/global.css"
/*!*********************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles/global.css ***!
  \*********************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
 
  /*CONTENT*/
  --content-primary: #FFFFFF;
  --content-secondary: #98959D;
  --content-tertiary: #666666;
  --content-brand: #9282FA;

  /* BACKGROUND: */
  --bg-official: #14151D;
  --bg-primary: #151515;
  --bg-secondary: #1E1E1E;
  --bg-tertiary: #23242C;
  --bg-brand: #9282FA;
  --bg-highlights: #BDB4FA;

  /* BORDER */
  --bd-primary: #3E3C41;
  --bd-secondary: #86818c;
  --bd-brand: #9282FA;
  --bd-divisor: #353339;

  /* ACCENT */
  --ac-blue: #027df0;
  --ac-blue-light: #16487a;
  --ac-yellow: #f0dc02;
  --ac-yellow-light: #756e1b;
  --ac-orange: #f09102;
  --ac-orange-light: #75501b;

  /* FONTS */
  --font-inter: "Inter", sans-serif;
  --font-interTight:"Inter Tight", sans-serif;

  --tx-title: 600 24px/32px var(--font-interTight);
  
  --tx-p-medium: 600 14px/24px var(--font-inter); 
  --tx-p-small: 300 12px/16px var(--font-inter); 
  --tx-lb-large: 600 16px/24px var(--font-inter); 
  --tx-lb-medium: 600 14px/24px var(--font-inter); 
  --tx-lb-small: 600 12px/16px var(--font-inter); 
  --tx-link: 300 12px/16px var(--font-inter); 

}

.flex {
  display: flex;
} 

body {
  background-color: var(--bg-official);
  color: var(--content-primary);
  font: var(--tx-p-medium);
}

h1 {
  font: var(--tx-title);
}

p {
  font: var(--tx-p-medium);
  color: var(--content-secondary);
}

span {
  font: var(--tx-p-small);
}`, "",{"version":3,"sources":["webpack://./src/styles/global.css"],"names":[],"mappings":"AAAA;;;EAGE,SAAS;EACT,UAAU;EACV,sBAAsB;AACxB;;AAEA;;EAEE,UAAU;EACV,0BAA0B;EAC1B,4BAA4B;EAC5B,2BAA2B;EAC3B,wBAAwB;;EAExB,gBAAgB;EAChB,sBAAsB;EACtB,qBAAqB;EACrB,uBAAuB;EACvB,sBAAsB;EACtB,mBAAmB;EACnB,wBAAwB;;EAExB,WAAW;EACX,qBAAqB;EACrB,uBAAuB;EACvB,mBAAmB;EACnB,qBAAqB;;EAErB,WAAW;EACX,kBAAkB;EAClB,wBAAwB;EACxB,oBAAoB;EACpB,0BAA0B;EAC1B,oBAAoB;EACpB,0BAA0B;;EAE1B,UAAU;EACV,iCAAiC;EACjC,2CAA2C;;EAE3C,gDAAgD;;EAEhD,8CAA8C;EAC9C,6CAA6C;EAC7C,8CAA8C;EAC9C,+CAA+C;EAC/C,8CAA8C;EAC9C,0CAA0C;;AAE5C;;AAEA;EACE,aAAa;AACf;;AAEA;EACE,oCAAoC;EACpC,6BAA6B;EAC7B,wBAAwB;AAC1B;;AAEA;EACE,qBAAqB;AACvB;;AAEA;EACE,wBAAwB;EACxB,+BAA+B;AACjC;;AAEA;EACE,uBAAuB;AACzB","sourcesContent":["*,\r\n*::before,\r\n*::after {\r\n  margin: 0;\r\n  padding: 0;\r\n  box-sizing: border-box;\r\n}\r\n\r\n:root {\r\n \r\n  /*CONTENT*/\r\n  --content-primary: #FFFFFF;\r\n  --content-secondary: #98959D;\r\n  --content-tertiary: #666666;\r\n  --content-brand: #9282FA;\r\n\r\n  /* BACKGROUND: */\r\n  --bg-official: #14151D;\r\n  --bg-primary: #151515;\r\n  --bg-secondary: #1E1E1E;\r\n  --bg-tertiary: #23242C;\r\n  --bg-brand: #9282FA;\r\n  --bg-highlights: #BDB4FA;\r\n\r\n  /* BORDER */\r\n  --bd-primary: #3E3C41;\r\n  --bd-secondary: #86818c;\r\n  --bd-brand: #9282FA;\r\n  --bd-divisor: #353339;\r\n\r\n  /* ACCENT */\r\n  --ac-blue: #027df0;\r\n  --ac-blue-light: #16487a;\r\n  --ac-yellow: #f0dc02;\r\n  --ac-yellow-light: #756e1b;\r\n  --ac-orange: #f09102;\r\n  --ac-orange-light: #75501b;\r\n\r\n  /* FONTS */\r\n  --font-inter: \"Inter\", sans-serif;\r\n  --font-interTight:\"Inter Tight\", sans-serif;\r\n\r\n  --tx-title: 600 24px/32px var(--font-interTight);\r\n  \r\n  --tx-p-medium: 600 14px/24px var(--font-inter); \r\n  --tx-p-small: 300 12px/16px var(--font-inter); \r\n  --tx-lb-large: 600 16px/24px var(--font-inter); \r\n  --tx-lb-medium: 600 14px/24px var(--font-inter); \r\n  --tx-lb-small: 600 12px/16px var(--font-inter); \r\n  --tx-link: 300 12px/16px var(--font-inter); \r\n\r\n}\r\n\r\n.flex {\r\n  display: flex;\r\n} \r\n\r\nbody {\r\n  background-color: var(--bg-official);\r\n  color: var(--content-primary);\r\n  font: var(--tx-p-medium);\r\n}\r\n\r\nh1 {\r\n  font: var(--tx-title);\r\n}\r\n\r\np {\r\n  font: var(--tx-p-medium);\r\n  color: var(--content-secondary);\r\n}\r\n\r\nspan {\r\n  font: var(--tx-p-small);\r\n}"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles/nav.css"
/*!******************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles/nav.css ***!
  \******************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.logo {
  
  align-items: center;
  justify-content: center;

  width: 100%;
  max-width: 150px;
  height: 50px;
  background-color: var(--bg-tertiary);
  border: transparent 1px var(--bd-divisor);
  border-radius: 0px 1px 10px 0px;
}`, "",{"version":3,"sources":["webpack://./src/styles/nav.css"],"names":[],"mappings":"AAAA;;EAEE,mBAAmB;EACnB,uBAAuB;;EAEvB,WAAW;EACX,gBAAgB;EAChB,YAAY;EACZ,oCAAoC;EACpC,yCAAyC;EACzC,+BAA+B;AACjC","sourcesContent":[".logo {\r\n  \r\n  align-items: center;\r\n  justify-content: center;\r\n\r\n  width: 100%;\r\n  max-width: 150px;\r\n  height: 50px;\r\n  background-color: var(--bg-tertiary);\r\n  border: transparent 1px var(--bd-divisor);\r\n  border-radius: 0px 1px 10px 0px;\r\n}"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles/style.css"
/*!********************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles/style.css ***!
  \********************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../node_modules/css-loader/dist/runtime/getUrl.js */ "./node_modules/css-loader/dist/runtime/getUrl.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2__);
// Imports



var ___CSS_LOADER_URL_IMPORT_0___ = new URL(/* asset import */ __webpack_require__(/*! ../assets/Calendar-Minimalistic--Streamline-Solar.png */ "./src/assets/Calendar-Minimalistic--Streamline-Solar.png"), __webpack_require__.b);
var ___CSS_LOADER_URL_IMPORT_1___ = new URL(/* asset import */ __webpack_require__(/*! ../assets/Vector.png */ "./src/assets/Vector.png"), __webpack_require__.b);
var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
var ___CSS_LOADER_URL_REPLACEMENT_0___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_0___);
var ___CSS_LOADER_URL_REPLACEMENT_1___ = _node_modules_css_loader_dist_runtime_getUrl_js__WEBPACK_IMPORTED_MODULE_2___default()(___CSS_LOADER_URL_IMPORT_1___);
// Module
___CSS_LOADER_EXPORT___.push([module.id, `.schedule {

  display: flex;
  flex-direction: column;
  gap: .5rem;
  
  align-items: center;
  width: calc(100% - 2rem);
  max-width: 44rem;
  margin-inline: auto;
  padding-block: 1rem ;
  
}

.schedule-period {
  
  display: flex;
  flex-direction: column;
  gap: 0;
  justify-content: space-between;

  padding: 1.25rem;
  width: 100%;
  background-color: var(--bg-tertiary);
  border-radius: 0.5rem;
  
}

.period-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-inline: -1.25rem;
  padding-inline: 1.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--bd-divisor);
}

.period-heading h2 {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.period-heading img {
  width: 1rem;
  height: 1rem;
}

.schedule-period-afternoon .period-heading img {
  filter: sepia(1) saturate(3) hue-rotate(350deg) brightness(1.15);
}

.schedule-period-night .period-heading img {
  filter: sepia(1) saturate(4) hue-rotate(5deg) brightness(1.2);
}

.appointments {
  width: 100%;
  list-style: none;
}

.appointments li {
  display: grid;
  grid-template-columns: 3.5rem minmax(0, 1.3fr) minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  padding-top: 2rem;
  padding-bottom: 1rem;
}

.appointment-customer {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  min-width: 0;
}

.appointment-customer strong {
  color: var(--content-primary);
  font: var(--tx-lb-small);
  white-space: nowrap;
}

.appointment-customer span,
.appointment-service {
  color: var(--content-secondary);
  font: var(--tx-p-small);
  min-width: 0;
}

.appointments time {
  color: var(--content-primary);
  font: var(--tx-lb-small);
}

.remove-appointment {
  border: 0;
  background: transparent;
  color: var(--content-secondary);
  font: var(--tx-link);
  cursor: pointer;
  transition: color 150ms ease;
}

.remove-appointment:hover {
  color: var(--content-primary);
}

.remove-appointment:focus-visible {
  outline: 2px solid var(--bd-brand);
  outline-offset: 3px;
}

.schedule > header {
  /* o ">" significa "Filho direto" */
  max-width: 44rem;
  width: 100%;

  padding-block: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.schedule-date {
  display: flex;
  align-items: center;
  gap: 0.5rem;

}

.schedule-date input {

  width: 170px;
  height: 48px;

  font: 400 16px/24px var(--font-inter);
  color: var(--content-secondary);
  background-color: var(--bg-official);
  border: 1px solid var(--bd-primary);
  border-radius: .5rem;

  background-image: url(${___CSS_LOADER_URL_REPLACEMENT_0___});
  background-repeat: no-repeat;
  background-position: 0.75rem center;
  background-size: 1.2rem;
  padding-left: 2.25rem;
}

.schedule-date input::-webkit-calendar-picker-indicator {
  opacity: 0;
  cursor: pointer;
}

.date-picker {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  position: relative;
}

.date-picker::after {

  content: "";
  position: absolute;
  right: 0.92rem;
  top: 40%;
  width: 0.9rem;
  height: 0.9rem;
  background-image: url(${___CSS_LOADER_URL_REPLACEMENT_1___});
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  pointer-events: none;
  
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.schedule > button {
  align-self: flex-end;
  padding: 0.75rem 1rem;
  background-color: var(--bg-brand);
  border: 0;
  border-radius: 0.5rem;
  font: 700 16px/24px var(--font-inter);
  cursor: pointer;
  margin-top: 10px;

  transition: filter 150ms ease, box-shadow 150ms ease;
}

.schedule > button:hover {
  filter: brightness(1.1);
  box-shadow: 0 0 8px var(--bg-brand), 0 0 2px var(--bg-brand);
}

.schedule > button:active {
  filter: brightness(1.1);
  box-shadow: 0 0 8px var(--bg-brand), 0 0 2px var(--bg-brand);
}

.schedule > button:focus-visible {
  outline: 5px solid var(--content-primary);
  outline-offset: 5px;
}

.appointment-dialog {
  width: min(440px, calc(100% - 2rem));
  max-height: calc(100vh - 2rem);
  margin: auto;
  padding: 0;
  overflow: auto;
  border: 1px solid var(--bd-divisor);
  border-radius: 0.75rem;
  background: var(--bg-tertiary);
  color: var(--content-primary);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
}

.appointment-dialog::backdrop {
  background: rgba(10, 10, 14, 0.78);
  backdrop-filter: blur(4px);
}

.appointment-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.5rem;
}

.appointment-form-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.25rem;
}

.appointment-form-header h2 {
  margin-bottom: 0.35rem;
  font: var(--tx-title);
}

.appointment-form-header p {
  color: var(--content-secondary);
  font: var(--tx-p-small);
}

.appointment-dialog-close {
  display: grid;
  flex: 0 0 2rem;
  width: 2rem;
  height: 2rem;
  place-items: center;
  border: 0;
  border-radius: 0.5rem;
  background: transparent;
  cursor: pointer;
}

.appointment-dialog-close:hover {
  background: var(--bg-secondary);
}

.appointment-dialog-close img {
  width: 1.25rem;
  height: 1.25rem;
}

.appointment-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: var(--content-primary);
  font: var(--tx-lb-small);
}

.appointment-input {
  display: flex;
  align-items: center;
  height: 48px;
  gap: 0.65rem;
  padding-inline: 0.75rem;
  border: 1px solid var(--bd-primary);
  border-radius: 0.5rem;
  background: var(--bg-official);
  transition: border-color 150ms ease;
}

.appointment-input:hover {
  border-color: var(--bd-brand);
}

.appointment-input:focus-within {
  border-color: var(--bd-brand);
}

.appointment-input:active {
  border-color: var(--bd-brand);
}

.appointment-input img {
  width: 1rem;
  height: 1rem;
  opacity: 0.75;
}

.appointment-input input,
.appointment-input select {
  min-width: 0;
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--content-primary);
  font: var(--tx-p-medium);
  color-scheme: dark;
}

.appointment-input input::placeholder {
  color: var(--content-secondary);
}

.appointment-input select {
  cursor: pointer;
}

.appointment-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.appointment-submit {
  align-self: flex-end;
  min-width: 112px;
  height: 44px;
  margin-top: 0.25rem;
  border: 0;
  border-radius: 0.5rem;
  background: var(--bg-brand);
  color: var(--bg-official);
  font: 700 14px/24px var(--font-inter);
  cursor: pointer;
  transition: filter 150ms ease, box-shadow 150ms ease;
}

.appointment-submit:hover {
  filter: brightness(1.1);
  box-shadow: 0 0 12px rgba(146, 130, 250, 0.35);
}

@media (max-width: 640px) {
  .schedule {
    width: calc(100% - 1.25rem);
  }

  .schedule > header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .schedule-heading p {
    max-width: 22rem;
  }

  .schedule-date,
  .date-picker {
    width: 100%;
  }

  .schedule-date input {
    width: 100%;
  }

  .appointments li {
    grid-template-columns: 3.25rem minmax(0, 1fr) auto;
    gap: 0.25rem 0.75rem;
    padding-top: 1.25rem;
  }

  .appointments time {
    grid-row: 1 / 3;
  }

  .appointment-customer {
    grid-column: 2;
  }

  .appointment-service {
    grid-column: 2;
  }

  .remove-appointment {
    grid-column: 3;
    grid-row: 1 / 3;
  }

  .schedule > button {
    align-self: stretch;
    width: 100%;
  }
}

@media (max-width: 420px) {
  .appointment-dialog {
    width: calc(100% - 1.25rem);
  }

  .appointment-form {
    padding: 1.25rem;
  }

  .appointment-form-row {
    grid-template-columns: 1fr;
  }

  .appointment-submit {
    width: 100%;
  }

  .schedule-period {
    padding-inline: 1rem;
  }

  .period-heading {
    margin-inline: -1rem;
    padding-inline: 1rem;
  }

  .appointments li {
    grid-template-columns: 3rem minmax(0, 1fr);
  }

  .appointment-customer,
  .appointment-service {
    grid-column: 2;
  }

  .remove-appointment {
    grid-column: 2;
    grid-row: 3;
    justify-self: start;
  }

  .schedule-date input {
    height: 44px;
  }
}`, "",{"version":3,"sources":["webpack://./src/styles/style.css"],"names":[],"mappings":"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","sourcesContent":[".schedule {\r\n\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: .5rem;\r\n  \r\n  align-items: center;\r\n  width: calc(100% - 2rem);\r\n  max-width: 44rem;\r\n  margin-inline: auto;\r\n  padding-block: 1rem ;\r\n  \r\n}\r\n\r\n.schedule-period {\r\n  \r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 0;\r\n  justify-content: space-between;\r\n\r\n  padding: 1.25rem;\r\n  width: 100%;\r\n  background-color: var(--bg-tertiary);\r\n  border-radius: 0.5rem;\r\n  \r\n}\r\n\r\n.period-heading {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  margin-inline: -1.25rem;\r\n  padding-inline: 1.25rem;\r\n  padding-bottom: 1rem;\r\n  border-bottom: 1px solid var(--bd-divisor);\r\n}\r\n\r\n.period-heading h2 {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.5rem;\r\n}\r\n\r\n.period-heading img {\r\n  width: 1rem;\r\n  height: 1rem;\r\n}\r\n\r\n.schedule-period-afternoon .period-heading img {\r\n  filter: sepia(1) saturate(3) hue-rotate(350deg) brightness(1.15);\r\n}\r\n\r\n.schedule-period-night .period-heading img {\r\n  filter: sepia(1) saturate(4) hue-rotate(5deg) brightness(1.2);\r\n}\r\n\r\n.appointments {\r\n  width: 100%;\r\n  list-style: none;\r\n}\r\n\r\n.appointments li {\r\n  display: grid;\r\n  grid-template-columns: 3.5rem minmax(0, 1.3fr) minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 1rem;\r\n  padding-top: 2rem;\r\n  padding-bottom: 1rem;\r\n}\r\n\r\n.appointment-customer {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.3rem;\r\n  min-width: 0;\r\n}\r\n\r\n.appointment-customer strong {\r\n  color: var(--content-primary);\r\n  font: var(--tx-lb-small);\r\n  white-space: nowrap;\r\n}\r\n\r\n.appointment-customer span,\r\n.appointment-service {\r\n  color: var(--content-secondary);\r\n  font: var(--tx-p-small);\r\n  min-width: 0;\r\n}\r\n\r\n.appointments time {\r\n  color: var(--content-primary);\r\n  font: var(--tx-lb-small);\r\n}\r\n\r\n.remove-appointment {\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--content-secondary);\r\n  font: var(--tx-link);\r\n  cursor: pointer;\r\n  transition: color 150ms ease;\r\n}\r\n\r\n.remove-appointment:hover {\r\n  color: var(--content-primary);\r\n}\r\n\r\n.remove-appointment:focus-visible {\r\n  outline: 2px solid var(--bd-brand);\r\n  outline-offset: 3px;\r\n}\r\n\r\n.schedule > header {\r\n  /* o \">\" significa \"Filho direto\" */\r\n  max-width: 44rem;\r\n  width: 100%;\r\n\r\n  padding-block: 15px;\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n}\r\n\r\n.schedule-date {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.5rem;\r\n\r\n}\r\n\r\n.schedule-date input {\r\n\r\n  width: 170px;\r\n  height: 48px;\r\n\r\n  font: 400 16px/24px var(--font-inter);\r\n  color: var(--content-secondary);\r\n  background-color: var(--bg-official);\r\n  border: 1px solid var(--bd-primary);\r\n  border-radius: .5rem;\r\n\r\n  background-image: url(\"../assets/Calendar-Minimalistic--Streamline-Solar.png\");\r\n  background-repeat: no-repeat;\r\n  background-position: 0.75rem center;\r\n  background-size: 1.2rem;\r\n  padding-left: 2.25rem;\r\n}\r\n\r\n.schedule-date input::-webkit-calendar-picker-indicator {\r\n  opacity: 0;\r\n  cursor: pointer;\r\n}\r\n\r\n.date-picker {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 0.5rem;\r\n\r\n  position: relative;\r\n}\r\n\r\n.date-picker::after {\r\n\r\n  content: \"\";\r\n  position: absolute;\r\n  right: 0.92rem;\r\n  top: 40%;\r\n  width: 0.9rem;\r\n  height: 0.9rem;\r\n  background-image: url(\"../assets/Vector.png\");\r\n  background-repeat: no-repeat;\r\n  background-position: center;\r\n  background-size: contain;\r\n  pointer-events: none;\r\n  \r\n}\r\n\r\n.visually-hidden {\r\n  position: absolute;\r\n  width: 1px;\r\n  height: 1px;\r\n  padding: 0;\r\n  margin: -1px;\r\n  overflow: hidden;\r\n  clip: rect(0, 0, 0, 0);\r\n  white-space: nowrap;\r\n  border: 0;\r\n}\r\n\r\n.schedule > button {\r\n  align-self: flex-end;\r\n  padding: 0.75rem 1rem;\r\n  background-color: var(--bg-brand);\r\n  border: 0;\r\n  border-radius: 0.5rem;\r\n  font: 700 16px/24px var(--font-inter);\r\n  cursor: pointer;\r\n  margin-top: 10px;\r\n\r\n  transition: filter 150ms ease, box-shadow 150ms ease;\r\n}\r\n\r\n.schedule > button:hover {\r\n  filter: brightness(1.1);\r\n  box-shadow: 0 0 8px var(--bg-brand), 0 0 2px var(--bg-brand);\r\n}\r\n\r\n.schedule > button:active {\r\n  filter: brightness(1.1);\r\n  box-shadow: 0 0 8px var(--bg-brand), 0 0 2px var(--bg-brand);\r\n}\r\n\r\n.schedule > button:focus-visible {\r\n  outline: 5px solid var(--content-primary);\r\n  outline-offset: 5px;\r\n}\r\n\r\n.appointment-dialog {\r\n  width: min(440px, calc(100% - 2rem));\r\n  max-height: calc(100vh - 2rem);\r\n  margin: auto;\r\n  padding: 0;\r\n  overflow: auto;\r\n  border: 1px solid var(--bd-divisor);\r\n  border-radius: 0.75rem;\r\n  background: var(--bg-tertiary);\r\n  color: var(--content-primary);\r\n  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);\r\n}\r\n\r\n.appointment-dialog::backdrop {\r\n  background: rgba(10, 10, 14, 0.78);\r\n  backdrop-filter: blur(4px);\r\n}\r\n\r\n.appointment-form {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 1rem;\r\n  padding: 1.5rem;\r\n}\r\n\r\n.appointment-form-header {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 1rem;\r\n  margin-bottom: 0.25rem;\r\n}\r\n\r\n.appointment-form-header h2 {\r\n  margin-bottom: 0.35rem;\r\n  font: var(--tx-title);\r\n}\r\n\r\n.appointment-form-header p {\r\n  color: var(--content-secondary);\r\n  font: var(--tx-p-small);\r\n}\r\n\r\n.appointment-dialog-close {\r\n  display: grid;\r\n  flex: 0 0 2rem;\r\n  width: 2rem;\r\n  height: 2rem;\r\n  place-items: center;\r\n  border: 0;\r\n  border-radius: 0.5rem;\r\n  background: transparent;\r\n  cursor: pointer;\r\n}\r\n\r\n.appointment-dialog-close:hover {\r\n  background: var(--bg-secondary);\r\n}\r\n\r\n.appointment-dialog-close img {\r\n  width: 1.25rem;\r\n  height: 1.25rem;\r\n}\r\n\r\n.appointment-field {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 0.5rem;\r\n  color: var(--content-primary);\r\n  font: var(--tx-lb-small);\r\n}\r\n\r\n.appointment-input {\r\n  display: flex;\r\n  align-items: center;\r\n  height: 48px;\r\n  gap: 0.65rem;\r\n  padding-inline: 0.75rem;\r\n  border: 1px solid var(--bd-primary);\r\n  border-radius: 0.5rem;\r\n  background: var(--bg-official);\r\n  transition: border-color 150ms ease;\r\n}\r\n\r\n.appointment-input:hover {\r\n  border-color: var(--bd-brand);\r\n}\r\n\r\n.appointment-input:focus-within {\r\n  border-color: var(--bd-brand);\r\n}\r\n\r\n.appointment-input:active {\r\n  border-color: var(--bd-brand);\r\n}\r\n\r\n.appointment-input img {\r\n  width: 1rem;\r\n  height: 1rem;\r\n  opacity: 0.75;\r\n}\r\n\r\n.appointment-input input,\r\n.appointment-input select {\r\n  min-width: 0;\r\n  width: 100%;\r\n  border: 0;\r\n  outline: 0;\r\n  background: transparent;\r\n  color: var(--content-primary);\r\n  font: var(--tx-p-medium);\r\n  color-scheme: dark;\r\n}\r\n\r\n.appointment-input input::placeholder {\r\n  color: var(--content-secondary);\r\n}\r\n\r\n.appointment-input select {\r\n  cursor: pointer;\r\n}\r\n\r\n.appointment-form-row {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 0.75rem;\r\n}\r\n\r\n.appointment-submit {\r\n  align-self: flex-end;\r\n  min-width: 112px;\r\n  height: 44px;\r\n  margin-top: 0.25rem;\r\n  border: 0;\r\n  border-radius: 0.5rem;\r\n  background: var(--bg-brand);\r\n  color: var(--bg-official);\r\n  font: 700 14px/24px var(--font-inter);\r\n  cursor: pointer;\r\n  transition: filter 150ms ease, box-shadow 150ms ease;\r\n}\r\n\r\n.appointment-submit:hover {\r\n  filter: brightness(1.1);\r\n  box-shadow: 0 0 12px rgba(146, 130, 250, 0.35);\r\n}\r\n\r\n@media (max-width: 640px) {\r\n  .schedule {\r\n    width: calc(100% - 1.25rem);\r\n  }\r\n\r\n  .schedule > header {\r\n    flex-direction: column;\r\n    align-items: flex-start;\r\n    gap: 1rem;\r\n  }\r\n\r\n  .schedule-heading p {\r\n    max-width: 22rem;\r\n  }\r\n\r\n  .schedule-date,\r\n  .date-picker {\r\n    width: 100%;\r\n  }\r\n\r\n  .schedule-date input {\r\n    width: 100%;\r\n  }\r\n\r\n  .appointments li {\r\n    grid-template-columns: 3.25rem minmax(0, 1fr) auto;\r\n    gap: 0.25rem 0.75rem;\r\n    padding-top: 1.25rem;\r\n  }\r\n\r\n  .appointments time {\r\n    grid-row: 1 / 3;\r\n  }\r\n\r\n  .appointment-customer {\r\n    grid-column: 2;\r\n  }\r\n\r\n  .appointment-service {\r\n    grid-column: 2;\r\n  }\r\n\r\n  .remove-appointment {\r\n    grid-column: 3;\r\n    grid-row: 1 / 3;\r\n  }\r\n\r\n  .schedule > button {\r\n    align-self: stretch;\r\n    width: 100%;\r\n  }\r\n}\r\n\r\n@media (max-width: 420px) {\r\n  .appointment-dialog {\r\n    width: calc(100% - 1.25rem);\r\n  }\r\n\r\n  .appointment-form {\r\n    padding: 1.25rem;\r\n  }\r\n\r\n  .appointment-form-row {\r\n    grid-template-columns: 1fr;\r\n  }\r\n\r\n  .appointment-submit {\r\n    width: 100%;\r\n  }\r\n\r\n  .schedule-period {\r\n    padding-inline: 1rem;\r\n  }\r\n\r\n  .period-heading {\r\n    margin-inline: -1rem;\r\n    padding-inline: 1rem;\r\n  }\r\n\r\n  .appointments li {\r\n    grid-template-columns: 3rem minmax(0, 1fr);\r\n  }\r\n\r\n  .appointment-customer,\r\n  .appointment-service {\r\n    grid-column: 2;\r\n  }\r\n\r\n  .remove-appointment {\r\n    grid-column: 2;\r\n    grid-row: 3;\r\n    justify-self: start;\r\n  }\r\n\r\n  .schedule-date input {\r\n    height: 44px;\r\n  }\r\n}"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/getUrl.js"
/*!********************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/getUrl.js ***!
  \********************************************************/
(module) {

"use strict";


module.exports = function (url, options) {
  if (!options) {
    options = {};
  }
  if (!url) {
    return url;
  }
  url = String(url.__esModule ? url.default : url);

  // If url is already wrapped in quotes, remove them
  if (/^['"].*['"]$/.test(url)) {
    url = url.slice(1, -1);
  }
  if (options.hash) {
    url += options.hash;
  }

  // Should url be wrapped?
  // See https://drafts.csswg.org/css-values-3/#urls
  if (/["'() \t\n]|(%20)/.test(url) || options.needQuotes) {
    return "\"".concat(url.replace(/"/g, '\\"').replace(/\n/g, "\\n"), "\"");
  }
  return url;
};

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/sourceMaps.js"
/*!************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/sourceMaps.js ***!
  \************************************************************/
(module) {

"use strict";


module.exports = function (item) {
  var content = item[1];
  var cssMapping = item[3];
  if (!cssMapping) {
    return content;
  }
  if (typeof btoa === "function") {
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    return [content].concat([sourceMapping]).join("\n");
  }
  return [content].join("\n");
};

/***/ },

/***/ "./src/styles/global.css"
/*!*******************************!*\
  !*** ./src/styles/global.css ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_global_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./global.css */ "./node_modules/css-loader/dist/cjs.js!./src/styles/global.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_global_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_global_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_global_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_global_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/styles/nav.css"
/*!****************************!*\
  !*** ./src/styles/nav.css ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_nav_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./nav.css */ "./node_modules/css-loader/dist/cjs.js!./src/styles/nav.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_nav_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_nav_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_nav_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_nav_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/styles/style.css"
/*!******************************!*\
  !*** ./src/styles/style.css ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../node_modules/css-loader/dist/cjs.js!./style.css */ "./node_modules/css-loader/dist/cjs.js!./src/styles/style.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

"use strict";


var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

"use strict";


var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

"use strict";


/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";


/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

"use strict";


/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

"use strict";


/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ },

/***/ "./src/assets/Calendar-Minimalistic--Streamline-Solar.png"
/*!****************************************************************!*\
  !*** ./src/assets/Calendar-Minimalistic--Streamline-Solar.png ***!
  \****************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "assets/Calendar-Minimalistic--Streamline-Solar.png";

/***/ },

/***/ "./src/assets/Vector.png"
/*!*******************************!*\
  !*** ./src/assets/Vector.png ***!
  \*******************************/
(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "assets/Vector.png";

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		const document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^https?:/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// no installed chunks
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// no jsonp function
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_global_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/global.css */ "./src/styles/global.css");
/* harmony import */ var _styles_style_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./styles/style.css */ "./src/styles/style.css");
/* harmony import */ var _styles_nav_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./styles/nav.css */ "./src/styles/nav.css");
/* harmony import */ var _scripts_date_picker_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./scripts/date.picker.js */ "./src/scripts/date.picker.js");
/* harmony import */ var _scripts_date_picker_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_scripts_date_picker_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _scripts_appointments_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./scripts/appointments.js */ "./src/scripts/appointments.js");
/* harmony import */ var _scripts_appointments_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_scripts_appointments_js__WEBPACK_IMPORTED_MODULE_4__);
// CSS




//JS


})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map