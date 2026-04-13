const perguntas = [
      {
        pergunta: "Qual jogo da franquia ficou famoso pelo modo história com polícia?",
        respostas: [
          { texto: "Need for Speed Underground", correta: false },
          { texto: "Need for Speed Most Wanted", correta: true },
          { texto: "Need for Speed Heat", correta: false }
        ]
      },
      {
        pergunta: "Qual é o foco principal da série Need for Speed?",
        respostas: [
          { texto: "Simulação de voo", correta: false },
          { texto: "Corridas de rua", correta: true },
          { texto: "FPS (tiro)", correta: false }
        ]
      },
      {
        pergunta: "O que você ganha ao vencer corridas?",
        respostas: [
          { texto: "Dinheiro e reputação", correta: true },
          { texto: "Nada", correta: false },
          { texto: "Armas", correta: false }
        ]
      }
    ];

    let perguntaAtual = 0;
    let pontuacao = 0;

    const perguntaEl = document.getElementById("pergunta");
    const respostasEl = document.getElementById("respostas");
    const resultadoEl = document.getElementById("resultado");

    function carregarPergunta() {
      respostasEl.innerHTML = "";
      const atual = perguntas[perguntaAtual];
      perguntaEl.innerText = atual.pergunta;

      atual.respostas.forEach(resposta => {
        const botao = document.createElement("button");
        botao.innerText = resposta.texto;

        botao.onclick = () => {
          if (resposta.correta) {
            pontuacao++;
          }

          perguntaAtual++;

          if (perguntaAtual < perguntas.length) {
            carregarPergunta();
          } else {
            mostrarResultado();
          }
        };

        respostasEl.appendChild(botao);
      });
    }

    function mostrarResultado() {
      perguntaEl.innerText = "Quiz finalizado!";
      respostasEl.innerHTML = "";

      resultadoEl.innerText = `Você fez ${pontuacao} de ${perguntas.length} pontos!`;

      if (pontuacao === 3) {
        resultadoEl.innerText += " 🔥 Você é um piloto lendário!";
      } else if (pontuacao >= 2) {
        resultadoEl.innerText += " 🚗 Mandou bem!";
      } else {
        resultadoEl.innerText += " 😅 Precisa treinar mais!";
      }
    }

    carregarPergunta();