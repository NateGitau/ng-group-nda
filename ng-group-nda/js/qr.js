export function generateQR(id){

new QRCode(
document.getElementById("qrcode"),
{
text:`https://yourwebsite.netlify.app/verify.html?id=${id}`,
width:180,
height:180
}
);

}