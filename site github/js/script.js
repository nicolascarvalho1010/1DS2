// Mensagem de boas-vindas
function mostrarMensagem() {
    alert("Bem-vindo à pesquisa sobre JSON!");
}
 
 
// Demonstração do JSON.parse()
function demonstrarParse() {
 
    const texto = '{"nome": "Joaquim", "idade": 26}';
 
    const pessoa = JSON.parse(texto);
 
    alert("Nome: " + pessoa.nome + "\nIdade: " + pessoa.idade);
 
}
 
 
// Demonstração do JSON.stringify()
function demonstrarStringify() {
 
    const pessoa = {
        nome: "Joaquim",
        idade: 26
    };
 
    const texto = JSON.stringify(pessoa);
 
    alert(texto);
 
}
 