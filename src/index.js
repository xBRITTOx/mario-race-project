const player1 = {
    NOME: "MARIO",
    VELOCIDADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0,
};

const player2 = {
    NOME: "LUIGI",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
};

const player3 = {
    NOME: "PEACH",
    VELOCIDADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 2,
    PONTOS: 0,
};

const player4 = {
    NOME: "BOWSER",
    VELOCIDADE: 5,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
};

const player5 = {
    NOME: "YOSHI",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 4,
    PODER: 3,
    PONTOS: 0,
};

const player6 ={
    NOME: "DONKEY KONG",
    VELOCIDADE: 2,
    MANOBRABILIDADE: 2,
    PODER: 5,
    PONTOS: 0,
}

async function rollDice(){
    return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock(){
    let random = Math.random()
    let result 

switch (true){
    case random < 0.33:
    result = "RETA"
        break;
    case random < 0.66:
        result = "CURVA"
        break;
    default:
        result = "CONFRONTO"
    }
    return result;
}

async function logRollResult(characterName, block, diceResult, attribute)
{
        console.log(`${characterName} ROLOU UM DADO DE ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}\n`);
}

async function playRaceEngine(character1, character2){

    for (let round = 1; round <=5 ; round++) {
        console.log(`RODADA ${round} \n`);

        let block = await getRandomBlock();
        console.log(`BLOCO SORTEADO: ${block} \n`);

        //rolar os dados.
    let diceResult1 = await rollDice();
    let diceResult2 = await rollDice();

    //teste de habilidade
    let totalTestSkil1 = 0;
    let totalTestSkil2 = 0;

    if(block === "RETA"){
        totalTestSkil1 = character1.VELOCIDADE + diceResult1;
        totalTestSkil2 = character2.VELOCIDADE + diceResult2;

        await logRollResult(
            character1.NOME,
            "VELOCIDADE",
            diceResult1,
            character1.VELOCIDADE
        );

        await logRollResult(
            character2.NOME,
            "VELOCIDADE",
            diceResult2,
            character2.VELOCIDADE
        );
        
    if (totalTestSkil1 > totalTestSkil2){
        console.log(`${character1.NOME} GANHOU UM PONTO!`);
        character1.PONTOS++;
    } else if (totalTestSkil2 > totalTestSkil1){
        console.log(`${character2.NOME} GANHOU UM PONTO!`);
        character2.PONTOS++;
    } else {
        console.log("EMPATE! NINGUÉM GANHOU PONTO!");}
    }
    
    if(block === "CURVA"){
        totalTestSkil1 = character1.MANOBRABILIDADE + diceResult1;
        totalTestSkil2 = character2.MANOBRABILIDADE + diceResult2;

    await logRollResult(
            character1.NOME,
            "MANOBRABILIDADE",
            diceResult1,
            character1.MANOBRABILIDADE
        );
        
        await logRollResult(
            character2.NOME,
            "MANOBRABILIDADE",
            diceResult2,
            character2.MANOBRABILIDADE
        );

        if (totalTestSkil1 > totalTestSkil2){
        console.log(`${character1.NOME} GANHOU UM PONTO!`);
            character1.PONTOS++;
        } else if (totalTestSkil2 > totalTestSkil1){
        console.log(`${character2.NOME} GANHOU UM PONTO!`);
            character2.PONTOS++;
        } else {
        console.log("EMPATE! NINGUÉM GANHOU PONTO!");}

    }
    
    if(block === "CONFRONTO"){
        let powerResult1 = diceResult1 + character1.PODER;
        let powerResult2 = diceResult2 + character2.PODER;

        console.log(`${character1.NOME} CONFRONTOU COM ${character2.NOME} !\n`);


        await logRollResult(
            character1.NOME,
            "PODER",
            diceResult1,
            character1.PODER
        );
        
        await logRollResult(
            character2.NOME,
            "PODER",
            diceResult2,
            character2.PODER
        );

        if (powerResult1 > powerResult2 && character2.PONTOS >0){
            console.log(`${character1.NOME} VENCEU O CONFRONTO! ${character2.NOME} PERDEU UM PONTO!`);
            character2.PONTOS--;
        }

        if (powerResult2 > powerResult1 && character1.PONTOS >0){
            console.log(`${character2.NOME} VENCEU O CONFRONTO! ${character1.NOME} PERDEU UM PONTO!`);
            character1.PONTOS--;
        }

        console.log(powerResult2 === powerResult1 ? "CONFRONTO EMPATADO. NENHUM PONTO FOI PERDIDO!" : "");

}

    console.log("------------------------------------\n");
    }
}

async function declareWinner(character1, character2) {
    console.log("RESULTADO FINAL:");
    console.log(`${character1.NOME}: ${character1.PONTOS} PONTO(S)!`);
    console.log(`${character2.NOME}: ${character2.PONTOS} PONTO(S)!`);

    if(character1.PONTOS > character2.PONTOS){
        console.log(`\n${character1.NOME} VENCEU A CORRIDA! PARABÉNS!`);
    }else if (character2.PONTOS > character1.PONTOS){
        console.log(`\n${character2.NOME} VENCEU A CORRIDA! PARABÉNS!`);
    }else{
        console.log(`A CORRIDA ENTRE ${character1.NOME} E ${character2.NOME} TERMINOU EMPATADA!`);
    }
}

(async function main(){
    console.log(`CORRIDA ENTRE ${player1.NOME} e ${player2.NOME} COMEÇANDO ... \n`);

    await playRaceEngine(player1, player2);
    await declareWinner(player1, player2 );

})();


//(async{})() - função auto invocável

//node src/index.js - comando para rodar o código no terminal