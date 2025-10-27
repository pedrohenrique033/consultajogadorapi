const btnBuscar = document.getElementById("btnBuscar");
const btnAleatorio = document.getElementById("btnAleatorio");
const resultado = document.getElementById("resultado");

btnBuscar.addEventListener("click", buscarJogador);
btnAleatorio.addEventListener("click", jogadorAleatorio);

async function buscarJogador() {
  const nome = document.getElementById("nomeJogador").value.trim();

  if (!nome) {
    resultado.innerHTML = "<p>⚠️ Por favor, digite o nome de um jogador.</p>";
    return;
  }

  resultado.innerHTML = "<p>Buscando...</p>";

  try {
    const resposta = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${nome}`);
    const dados = await resposta.json();

    if (!dados.player) {
      resultado.innerHTML = "<p>❌ Jogador não encontrado.</p>";
      return;
    }

    const jogador = dados.player[0];
    exibirJogador(jogador);
  } catch (erro) {
    console.error(erro);
    resultado.innerHTML = "<p>Erro ao buscar jogador. Tente novamente.</p>";
  }
}

async function jogadorAleatorio() {
  resultado.innerHTML = "<p>Carregando jogador aleatório...</p>";

  try {
    const resposta = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=Messi`);
    const dados = await resposta.json();

    // Pequeno truque: pegamos um nome aleatório de uma lista pra variar
    const nomes = ["Messi", "Neymar", "Cristiano Ronaldo", "Mbappe", "Vinicius Jr", "Modric", "Salah", "Benzema", "Suarez", "Kane"];
    const nomeAleatorio = nomes[Math.floor(Math.random() * nomes.length)];

    const respostaAleatoria = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${nomeAleatorio}`);
    const dadosAleatorios = await respostaAleatoria.json();

    if (dadosAleatorios.player) {
      const jogador = dadosAleatorios.player[0];
      exibirJogador(jogador);
    }
  } catch (erro) {
    resultado.innerHTML = "<p>Erro ao buscar jogador aleatório.</p>";
  }
}

function exibirJogador(jogador) {
  resultado.innerHTML = `
    <h2>${jogador.strPlayer}</h2>
    <p><strong>Time:</strong> ${jogador.strTeam || 'Sem clube'}</p>
    <p><strong>Posição:</strong> ${jogador.strPosition || 'N/A'}</p>
    <p><strong>Nacionalidade:</strong> ${jogador.strNationality}</p>
    ${jogador.dateBorn ? `<p><strong>Nascimento:</strong> ${jogador.dateBorn}</p>` : ""}
    ${jogador.strThumb ? `<img src="${jogador.strThumb}" alt="Foto de ${jogador.strPlayer}">` : ""}
  `;
}
