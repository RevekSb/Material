class Funcionario {
    #nome;
    #matricula;
    #salario;

    constructor(nome, matricula, salario) {
        this.nome = nome;               
        this.matricula = matricula;
        this.salario = salario;
    }

    get nome() {
        return this.#nome;
    }
    get matricula() {
        return this.#matricula;         
    }
    get salario() {
        return this.#salario;
    }

    set nome(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw "O nome deve ser um texto não vazio";
        }
        this.#nome = valor.trim();
    }
    set matricula(valor) {
        if (typeof valor !== "number" || valor <= 0) {
            throw "A matrícula deve ser um número maior que zero";
        }
        this.#matricula = valor;
    }
    set salario(valor) {
        if (typeof valor !== "number" || valor <= 0) {
            throw "O salário deve ser um número maior que zero";
        }
        this.#salario = valor;
    }

    exibirDados() {
        return `Nome: ${this.#nome} | Matrícula: ${this.#matricula} | Salário: ${this.#salario}`;
    }
}

class Professor extends Funcionario {
    #disciplina;
    #cargaHoraria;

    constructor(nome, matricula, salario, disciplina, cargaHoraria) {
        super(nome, matricula, salario);     
        this.disciplina = disciplina;
        this.cargaHoraria = cargaHoraria;
    }

    get disciplina() {
        return this.#disciplina;
    }
    get cargaHoraria() {
        return this.#cargaHoraria;
    }

    set disciplina(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw "A disciplina deve ser um texto não vazio";
        }
        this.#disciplina = valor.trim();
    }
    set cargaHoraria(valor) {
        if (typeof valor !== "number" || valor <= 0) {
            throw "A carga horária deve ser um número maior que zero";
        }
        this.#cargaHoraria = valor;
    }

    exibirDados() {
        return `${super.exibirDados()} | Disciplina: ${this.#disciplina} | Carga Horária: ${this.#cargaHoraria}`;
    }
}

class Coordenador extends Professor {
    #curso;
    #sala;

    constructor(nome, matricula, salario, disciplina, cargaHoraria, curso, sala) {
        super(nome, matricula, salario, disciplina, cargaHoraria);   
        this.curso = curso;
        this.sala = sala;
    }

    get curso() {
        return this.#curso;
    }
    get sala() {
        return this.#sala;
    }

    set curso(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw "O curso deve ser um texto não vazio";
        }
        this.#curso = valor.trim();
    }
    set sala(valor) {
        if (typeof valor !== "number" || valor <= 0) {
            throw "A sala deve ser um número maior que zero";
        }
        this.#sala = valor;
    }

    exibirDados() {
        return `${super.exibirDados()} | Curso: ${this.#curso} | Sala: ${this.#sala}`;
    }
}

class Secretario extends Funcionario {
    #turno;
    #ramal;

    constructor(nome, matricula, salario, turno, ramal) {
        super(nome, matricula, salario);
        this.turno = turno;
        this.ramal = ramal;
    }

    get turno() {
        return this.#turno;
    }
    get ramal() {
        return this.#ramal;
    }

    set turno(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            throw "O turno deve ser um texto não vazio";
        }
        this.#turno = valor.trim();
    }
    set ramal(valor) {
        if (typeof valor !== "number" || valor <= 0) {
            throw "O ramal deve ser um número maior que zero";
        }
        this.#ramal = valor;
    }

    exibirDados() {
        return `${super.exibirDados()} | Turno: ${this.#turno} | Ramal: ${this.#ramal}`;
    }
}

const funcionario = new Funcionario("Lucas", 12, 1200);
const professor = new Professor("Clara", 31, 3000, "Química", 120);
const coordenador = new Coordenador("Helena", 7, 3500, "Programação", 140, "ADS", 12);
const secretario = new Secretario("  Beto  ", 45, 1800, "Noite", 204);

console.log(funcionario.exibirDados());
console.log(professor.exibirDados());
console.log(coordenador.exibirDados());
console.log(secretario.exibirDados());         

console.log(coordenador.disciplina);            
console.log(professor.curso);                   
