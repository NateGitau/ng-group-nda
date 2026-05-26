export async function generatePDF(data){

const { jsPDF } = window.jspdf;

const pdf = new jsPDF();

pdf.setFontSize(22);

pdf.text("NG Group NDA Agreement",20,20);

pdf.setFontSize(12);

pdf.text(`First Party: ${data.firstName}`,20,50);

pdf.text(`Second Party: ${data.secondName}`,20,60);

pdf.text(`Witness: ${data.witnessName}`,20,70);

pdf.text(`Agreement ID: ${data.id}`,20,80);

pdf.text(
"All parties agree to confidentiality obligations.",
20,
100
);

pdf.save(`NDA-${data.id}.pdf`);

}