function validarLogin(event){
    event.preventDefault()

    const usuariovalido = "adm"
    const senhavalido = "12345"

    const usuarioInput = document.getElementById("Usuario")
    const senhaInput = document.getElementById("password")
    const mensagemerro = document.getElementById("Mensagem-erro")
    mensagemerro.textContent = ""


    let usuario = usuarioInput
    let senha = senhaInput

if(usuario === usuariovalido && senha === senhavalido){
    window.alert("Login realizado com sucesso! Redirecionando...")
    return window.open('cadastro.html');

} else{
    mensagemerro.textContent = "Credenciais Inválidas"
    usuarioInput.focus()
    usuarioInput.value = ""
    senhaInput.value = ""
    return mensagemerro;
}
}

function salvarcadastro(event){

//Evitar o envio padrão do formulário
event.preventDefault()

//coletar os dados do formulário
const nome= document.getElementById("nome").value
const email= document.getElementById("email").value
const datanasc= document.getElementById("datanasc").value
const escolaridade= document.getElementById("escolaridade").value
const genero= document.querySelector("input[name='genero']:checked")?.value
const habilidadeSelecionadas= document.querySelectorAll("input[name='Habilidade']:cheked")

const habilidades = Array.from(habilidadeSelecionadas).map(x => x.value)


//criar o meu objeto
const usuario = {
    nome,
    email,
    datanasc,
    escolaridade,
    genero,
    habilidades

}
//Armazenar em LocalStorage od dados do cadastro 

localStorage.setItem("usuarioCadastro", JSON.stringify(usuario))
alert("Cadastro Efetuado com Sucesso!")
console.log("usuario");

}
