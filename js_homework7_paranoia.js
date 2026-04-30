var arr = [
    {
        userName:"Kety",
        lastName:"Smit",
        email:"sмit. test@gmail.com"
    },
    {
        userName:"Alaric",
        lastName:"Salvatore",
        email:"alaric.salvatore@yahoo.com"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.uk"
    },
    {
        userName: "Lina",
        lastName: "Vintur",
        email: "vintur.linagmail.com"
    },
    {
        userName: "Alina",
        lastName: "Vong",
        email: "vongAliceli@1ukrnet.com"   
    },
    {
        userName: "Alice",
        lastName: "Vong",
        email: "vongAliceli....avc@1ukrnet.com"   
    },
    {
        userName: "Alice",
        lastName: "Vong",
        email: "vong.Alic09.el34i@yahoo.com"
    }

];

var regex = /(^[a-zA-Z0-9]+)(\.[a-zA-Z0-9]+)*@(gmail|yahoo)\.com$/;
var emailAdress = arr.filter(user => regex.test(user.email)).map(user => user.email);
console.log(emailAdress);