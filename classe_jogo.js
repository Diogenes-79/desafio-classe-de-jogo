// Definição da Classe
class Heroi {
    
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Função de ataque
    atacar() {
        let ataque;

        // Definindo o tipo de ataque
        switch (this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
                break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'escudo';
        }

        // Saída
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}


// Criando heróis (Objetos)
const heroi1 = new Heroi("Gandalf", 1000, "Mago");
const heroi2 = new Heroi("Aragorn", 35, "Guerreiro");
const heroi3 = new Heroi("Lee", 25, "Monge");
const heroi4 = new Heroi("Shrek", 250, "Orc");

// Realizando ataque
heroi1.atacar(); 
heroi2.atacar(); 
heroi3.atacar();
heroi4.atacar(); 