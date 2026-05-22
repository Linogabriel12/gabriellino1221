const leitor = require('node:fs');
const dados = leitor.readFileSync("aluno.txt","utf-8").split("\r\n");
console.log(dados);

function criarAlunos(linha){
    const atributos = linha.split('|');
const aluno= {};
for (let i = 0; i < atributos.length; i++ ){
     const chaveValor =atributos.split (':');
      aluno[chaveValor[0].trim()]= chaveValor[1].trim();
} 
aluno[ 'media' ] =
    Number.parseFloat(aluno.nota1) +
    Number.parseFloat(aluno.nota2) +
    Number.parseFloat(aluno.nota3);

aluno.media /= 3;
aluno['situacao']= (aluno.media < 7 ) ? "Reprovado" : "Aprovado";
return aluno;
}  