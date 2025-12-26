class Aluno { 
    nome: string;
    idade: number;
    curso: string;

    apresentar(): string {
        return `Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e curso ${this.curso}.`;
    }
}

const aluno1 = new Aluno();
aluno1.nome = "David";
aluno1.idade = 32;
aluno1.curso = "Front-end";

console.log(aluno1.apresentar());