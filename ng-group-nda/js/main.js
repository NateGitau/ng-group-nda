import {
db,
collection,
addDoc
}
from './firebase-config.js';

import { generatePDF } from './pdf.js';

import { sendAgreementEmail } from './email.js';

import { generateQR } from './qr.js';

const form = document.getElementById("ndaForm");

form.addEventListener("submit", async(e)=>{

e.preventDefault();

const agreementID = "NDA-" + Date.now();

const data = {

id: agreementID,

firstName:
document.getElementById("firstName").value,

firstEmail:
document.getElementById("firstEmail").value,

secondName:
document.getElementById("secondName").value,

secondEmail:
document.getElementById("secondEmail").value,

witnessName:
document.getElementById("witnessName").value,

witnessEmail:
document.getElementById("witnessEmail").value

};

await addDoc(collection(db,"agreements"),data);

await sendAgreementEmail(data);

await generatePDF(data);

generateQR(agreementID);

window.location.href="success.html";

});