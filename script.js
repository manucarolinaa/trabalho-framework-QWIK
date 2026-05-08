const tabuleiro = document.getElementById("tabuleiro");
const contador = document.getElementById("contador");
const botao = document.getElementById("reiniciar");

const emojis = ["🐳", "🦑", "🦞", "🦈", "🐡", "🐢"];

let cartas = [];
let primeira = null;
let segunda = null;
let bloqueado = false;
let pares = 0;


function embaralhar(array) {
  return array.sort(() => Math.random() - 0.5);
}


function iniciarJogo() {
  tabuleiro.innerHTML = "";
  pares = 0;
  contador.textContent = 0;

  const duplicados = [...emojis, ...emojis];
  cartas = embaralhar(duplicados);

  cartas.forEach((emoji, index) => {
    const carta = document.createElement("div");
    carta.classList.add("carta");
    carta.dataset.index = index;
    carta.textContent = "?";

    carta.addEventListener("click", virarCarta);

    tabuleiro.appendChild(carta);
  });
}


function virarCarta(e) {
  const carta = e.target;
  const index = carta.dataset.index;

  if (bloqueado || carta.classList.contains("revelada")) return;

  carta.textContent = cartas[index];
  carta.classList.add("revelada");

  if (!primeira) {
    primeira = carta;
    return;
  }

  segunda = carta;
  verificar();
}


function verificar() {
  const match = primeira.textContent === segunda.textContent;

  if (match) {
    primeira.classList.add("correta");
    segunda.classList.add("correta");

    pares++;
    contador.textContent = pares;

    resetarJogada();

    if (pares === 6) {
      setTimeout(() => alert("🎉 Você venceu!"), 300);
    }

  } else {
    bloqueado = true;

    setTimeout(() => {
      primeira.textContent = "?";
      segunda.textContent = "?";

      primeira.classList.remove("revelada");
      segunda.classList.remove("revelada");

      resetarJogada();
    }, 1000);
  }
}


function resetarJogada() {
  [primeira, segunda] = [null, null];
  bloqueado = false;
}


botao.addEventListener("click", iniciarJogo);



iniciarJogo();