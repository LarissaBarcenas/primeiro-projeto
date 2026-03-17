import { helloWorld } from "./hello";
import { RandomNumbers, phi, pi, returnPI} from "./math";

function calcularArea() {
    const obj = {width: 10, heigth: 30}

    const area = obj.width * obj.heigth;

    return area;
}

function usuario () {
    const usuario = {
        nome: "Renato",
        idade: 40
    }
}

function calculo() {
    return
}

function validacao () {
    const valor = Math.random() < 0.5  ? 'a' : 'b';

    if (valor === 'a') {
        //..
    }
    else if (valor ==='b') {
        //...
    }
}

function exibirMensagem(pessoa: string, data: string): string {

    console.log(`Olá ${pessoa}, hoje é ${data}!`);

    return 'Teste';

}

exibirMensagem('Renato', '30/01/2024')

//FORMAS DE DECLARAR UMA VARIAVEL

let  mensagem: string = 'hello world';

let mensagem2 = 'hello world';

let number1: number = 3.3;

let number2 = 4;

let obj: any = {x: 0}

//booleana

let isTrue: boolean = false;

obj.y //não vai retorna por ser do tipo any

function olaMundo(mensagem:string): string { //se não dizer nada vai chamar que é any, pode dizer que o retorno é string
   
    return `Olá Mundo ${mensagem}:`
}

//objeto pt é o parâmetro do tipo objeto
function exibirCoordenadas(pt: {x: number, y: number}) {

    return `${pt.x} ${pt.y}`;

}

exibirCoordenadas({x:4, y: 6})

//Parâmetros opcionais
//sobrenome não é obrigatório, coloca a interrogação

function exibirNome(obj: {nome:string, sobrenome?:string}): string {

    let mensagem = ' ';
    
    if (obj.sobrenome === undefined) { //se o sobre for vazio
        mensagem = `Seu nome é ${obj.nome}`;
    }
    else{
        mensagem = `Seu nome é ${obj.nome} e o sobrenome é ${obj.sobrenome}`;
    } 

    return mensagem;
}

exibirNome({nome: 'Renato'});

exibirNome({nome: 'Renato', sobrenome: 'Gava'});

//union types = copiar tipos por exemplo number ou string

function exibirIds(id: number | string) {

    let mensagem = ' ';
    if (typeof id === 'number') { //se for número. Não precisar dar touppercase
        mensagem = 'o seu id númerico é ' + id.toString();
    }
    else {
        mensagem = id.toUpperCase();
    }

    return mensagem;
}

exibirIds(3);
exibirIds('345');

//type alias

interface Ponto {
    x: number,
    y: number
}

function imprimirPonto (p: Ponto) {

    return `O seu ponto é ${p.x} ${p.y}`; 
}

imprimirPonto({x: 3, y: 5});

//literal types

function imprimirTexto(texto: string, alinhamento: 'left' | 'right' | 'center') {
    //tem que passar um desses paramêtros 
}

imprimirTexto('meu texto',  'left');

//null e undefined significa que não tem nada na variavel

var teste = null;

console.log(teste); //vai estar nula

var teste2;

console.log(teste2); //var da indefined

//operador não nulo

function vivendoPerigosamente(x?: number |null) { //x como opicional
    console.log(x!.toFixed()); //exclamação quer dizer que mata o null e indefined
}

vivendoPerigosamente (4);

//array

function fazerAlgo (lista: Array<string>) {

}

function fazerAlgoTambém(lista: string []) {

}

fazerAlgo(new Array('hello', 'world'));

fazerAlgoTambém(['hello', 'world']);

//classes

class Point{
    x: number = 0
    y: number = 0
} 

let p = new Point();
p.x = 4;
p.y = 4;

console.log(`${p.x}, ${p.y}`)

//construtor

class BoasVindas {
    mensagem: string;

    constructor() {
        this.mensagem = 'Bem-vindo';        
    }
}

let m = new BoasVindas();

console.log(m.mensagem);

//readonly

class saudacoes {
    readonly mensagem: string; //quer dizer que só pode receber valor do construtor

    constructor() {
        this.mensagem = 'Muito bem-vindo!'
    }

    //metodos
    dizerOla() {
        console.log(this.mensagem)
    }
    
}

let s = new saudacoes();

//getters

class C {
    private_length = 0; //private: só trechos de código dentro da classe pode acessar

    get length(): number {
        
        if (this.length > 0)
            return 100;
        else
            return this.private_length;        
    }

    set length(value: number) {
        
        if (value > 0 )
            this.private_length = value;
    }
}

let c = new C();

c.length = 100; //quando atribuir um valor para a propriedade length, vai executar um trecho de codigo que será feita uma tratativa

console.log(C.length); //quando obter o valor da propriedade length, também vai fazer uma tratativa

//implementes = implementar uma interface

interface Pingavel {
    ping(): void
}

class Sonar implements Pingavel {

    ping(): void {
        console.log('ping');
    }
}

class Ball implements Pingavel {

    ping(): void {
        
    }
}

let sonar = new Sonar ();

//extends é a herança da classe

class Animal {
    protected andar() {
        console.log('animal andando');
    }

    constructor() {
        this.andar();
    }
}

class Cachorro extends Animal {
    public latir() {
        console.log('au au');
    }

    constructor() {
        super();
        this.latir();
    }
}

let viraLata = new Cachorro();

//visibilidade se não colocar nada é publico por padrão

helloWorld();

let r = new RandomNumbers ();

console.log(pi);










