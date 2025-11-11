// criamos variáveis para armazenar o valor que digitarmos no formulário
let email = document.querySelector("#exampleInputEmail1").value
let senha = document.querySelector("#exampleInputPassword1").textContent
let login = document.querySelector("#login")

// banco de dados fake
let emailBanco = "pibble67@gmail.com"
let senhaBanco = "pibble123"
login.addEventListener("click",(e)=>{
    e.preventDefault();

    if(email.value === emailBanco && senha.value === senhaBanco)
    {
        alert("Acesso permitido")

    }else{
        console.log(email.value,senha.value)
        alert("acesso negado")
    }
    
})

