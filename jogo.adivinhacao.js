const readline = require(`readline`);
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    });

    const numeroSecreto = Math.floor(Math.random() * 300) + 1;
    let tentativas = 1;

    console.log("Bem-vindo ao jogo de adivinhação!");

    
    function perguntar () {
        rl.question("Tente adivinhar o número entre 1 e 300: ", (resposta) => {
            const palpite = parseInt(resposta);

            if (palpite === numeroSecreto) {
                console.log("Parabéns! Você acertou o número secreto!");
                rl.close();
            } else if (palpite < numeroSecreto) {
                console.log("O número secreto é maior. Tente novamente.");
                perguntar();
            } else {
                tentativas ++
                console.log("O número secreto é menor. Tente novamente.");
                perguntar();
            }
        });
    }

    perguntar();

