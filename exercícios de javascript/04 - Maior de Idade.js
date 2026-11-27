/*
04 - Maior de Idade

Peça a idade da pessoa. Use if/else para mostrar "Acesso liberado"
se ela tiver 18 anos ou mais. Caso contrário, mostre
"Acesso bloqueado para menores". Teste com 17 e 18.
*/



const idade = prompt("Digite a idade")
console.log(idade)

if (idade >= 18){
    alert("Acesso Liberado")
}

else{
    alert("Acesso bloqueado para menores ")
}

