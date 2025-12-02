const choices = ["pedra", "papel", "tesoura"];
let jogadorPts = 0;
let maquinaPts = 0;

document
  .getElementById("pedra")
  .addEventListener("click", () => jogar("pedra"));

document
  .getElementById("papel")
  .addEventListener("click", () => jogar("papel"));

document
  .getElementById("tesoura")
  .addEventListener("click", () => jogar("tesoura"));

function jogar(userChoice) {
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  let result = "";

  if (userChoice === computerChoice) {
    result = "Empate!";
  } else if (
    (userChoice === "pedra" && computerChoice === "tesoura") ||
    (userChoice === "papel" && computerChoice === "pedra") ||
    (userChoice === "tesoura" && computerChoice === "papel")
  ) {
    result = "Você venceu!";
    jogadorPts++;
  } else {
    result = "Você perdeu 😫";
    maquinaPts++;
  }

  document.getElementById(
    "jogador"
  ).textContent = `A sua escolha foi ${userChoice}`;

  document.getElementById(
    "maquina"
  ).textContent = `A escolha da máquina foi ${computerChoice}`;

  document.getElementById("resultado").textContent = `${result}`;
  document.getElementById("jogadorPts").textContent = `${jogadorPts}`;
  document.getElementById("maquinaPts").textContent = `${maquinaPts}`;
}
