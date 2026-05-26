import {
db,
collection,
addDoc,
getDocs
}
from './firebase-config.js';

async function saveClause(){

const clause =
document.getElementById("clauseText").value;

await addDoc(
collection(db,"clauses"),
{
text:clause
}
);

alert("Clause Saved");

}

window.saveClause = saveClause;

async function loadAgreements(){

const snapshot =
await getDocs(collection(db,"agreements"));

const container =
document.getElementById("agreementsList");

snapshot.forEach(doc=>{

const data = doc.data();

container.innerHTML += `
<div class="clause-box">
<h3>${data.firstName} ↔ ${data.secondName}</h3>
<p>${data.firstEmail}</p>
<p>${data.secondEmail}</p>
<p>${data.id}</p>
</div>
`;

});

}

loadAgreements();