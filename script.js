const botoes = document.querySelectorAll(".btn");
const visor = document.querySelector("#visor");

const calcular = {
    "+": (a, b) => (a + b),
    "-": (a, b) => (a - b),
    "x": (a, b) => (a * b),
    "÷": (a, b) => (a / b),
    "%": (a, b) => ((a/100) * b)
};

let operacao = "";
let ultima_tecla = "_";
let numero = "";
let total = 0;
let ponto_permitido = true;


for (const botao of botoes) {
    botao.addEventListener("click", () => {
        // Apertou "AC" ou outra coisa depois do "="(se nao for uma operação).
        if (botao.textContent === "AC" || ultima_tecla === "=" && botao.textContent === "=") {
            // volta o efeito de piscar da tela.
            if (!visor.classList.contains("piscando")) {
                visor.classList.add("piscando");
            }
            visor.textContent = "0";
            ponto_permitido = true
            ultima_tecla = "_";
            total = 0;
            numero = "";
            operacao = ""; 


        } else if (ultima_tecla === "=" && !"+-x%÷".includes(botao.textContent)) {
            if (botao.textContent === ".") {
                if (!visor.textContent.includes(".")) {
                    visor.textContent = total + botao.textContent;
                    numero = total + botao.textContent;
                    ponto_permitido = false;
                } else {
                    return;
                }
            } else {
                numero = botao.textContent;
                visor.textContent = botao.textContent;
                 ponto_permitido = true;
            }
            ultima_tecla = botao.textContent;
            total = 0;
            operacao = "";   

        // Apertou "=", mostra o total.
        } else if (botao.textContent === "=") {
            if (ultima_tecla === "%") {
                total = total/100;
            } else if ("+-÷x".includes(ultima_tecla)){
                return;
            } else if (operacao === "") {
                return;
            } else {
                total = calcular[operacao](total, Number(numero))
            }
            ultima_tecla = "=";
            numero = String(total)
            operacao = ""
            visor.textContent = Number((total).toFixed(10));
            

        // Inicio da calculadora.
        } else if (ultima_tecla === "_" ) {
            // se apertar "."
            if (botao.textContent === ".") {
                ultima_tecla = ".";
                visor.textContent = "0.";
                numero = "0."
                ponto_permitido = false;

            // se apertar uma operação(faz nada).
            } else if (!"123456789-".includes(botao.textContent)) {
                return;

            // se apertar um número(altera o visor).
            } else {
                visor.textContent = botao.textContent;
                numero = botao.textContent;
            }
            visor.classList.remove("piscando");
            ultima_tecla = botao.textContent;

        // Depois do inicio da calculadora(padrão).
        } else {

            //Caso para "." 
            if (botao.textContent === ".") {
                if (ponto_permitido) {
                    if ("+-x%÷".includes(ultima_tecla)) {
                        return;
                    } else {
                        numero += "."
                        visor.textContent += ".";
                        ponto_permitido = false;
                    }
   
                } else {
                    return;
                }

            // Números
            } else if ("0123456789".includes(botao.textContent)){
                numero += botao.textContent;
                ultima_tecla = botao.textContent
                visor.textContent += botao.textContent;

            // Operações
            } else {
                if ( "+-x%÷".includes(ultima_tecla)) {
                    return;
                }
                else {
                    if (operacao === "") {
                        total = Number(numero);
                        numero = "";
                    } else {
                        total = calcular[operacao](total, Number(numero));
                    }
                    visor.textContent += ` ${botao.textContent} `;
                    ultima_tecla = botao.textContent;
                    numero = "";
                    ponto_permitido = true;
                    operacao = botao.textContent;                    
                }
            }
            
        }
    })
};
