emailjs.init("28WWQ4UjM7YemJZFz");

export async function sendAgreementEmail(data){

return emailjs.send(
"SERVICE_ID",
"TEMPLATE_ID",
{
first_name:data.firstName,
second_name:data.secondName,
first_email:data.firstEmail,
second_email:data.secondEmail,
agreement_id:data.id
}
);

}