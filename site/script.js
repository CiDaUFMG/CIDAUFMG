"use strict";

const CHAVE_TEMA = "cida-tema";

function salvarTema(tema) {
  try {
    localStorage.setItem(CHAVE_TEMA, tema);
  } catch {
    return;
  }
}

function iniciarTema() {
  const raiz = document.documentElement;
  const botao = document.querySelector(".botao-tema");

  const atualizarRotulo = () => {
    const escuro = raiz.dataset.theme === "dark";
    botao.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
  };

  botao.addEventListener("click", () => {
    const tema = raiz.dataset.theme === "dark" ? "light" : "dark";
    raiz.dataset.theme = tema;
    salvarTema(tema);
    atualizarRotulo();
  });

  atualizarRotulo();
}

function iniciarMenu() {
  const botao = document.querySelector(".botao-menu");
  const menu = document.querySelector(".menu");

  const alternar = (aberto) => {
    menu.classList.toggle("aberto", aberto);
    botao.setAttribute("aria-expanded", String(aberto));
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  };

  botao.addEventListener("click", () => {
    alternar(botao.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("aberto")) {
      alternar(false);
      botao.focus();
    }
  });

  document.addEventListener("click", (evento) => {
    if (!evento.target.closest(".cabecalho")) {
      alternar(false);
    }
  });
}

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function iniciarFiltros() {
  const filtros = document.querySelector(".filtros");

  if (!filtros) {
    return;
  }

  const campo = filtros.querySelector("input");
  const botoes = [...filtros.querySelectorAll("[data-filtro]")];
  const resultado = filtros.querySelector(".filtros-resultado");
  const secoes = [...document.querySelectorAll("[data-categoria]")].map((elemento) => ({
    elemento,
    itens: [...elemento.querySelectorAll("[data-item]")].map((item) => ({
      elemento: item,
      texto: normalizar(item.textContent),
    })),
  }));
  let categoria = "todos";

  const aplicar = () => {
    const termos = normalizar(campo.value).split(" ").filter(Boolean);
    let total = 0;

    secoes.forEach(({ elemento, itens }) => {
      const categoriaAtiva = categoria === "todos" || elemento.dataset.categoria === categoria;
      let visiveis = 0;

      itens.forEach((item) => {
        const visivel = categoriaAtiva && termos.every((termo) => item.texto.includes(termo));
        item.elemento.hidden = !visivel;
        visiveis += Number(visivel);
      });

      elemento.hidden = visiveis === 0;
      total += visiveis;
    });

    if (total === 0) {
      resultado.textContent = "Nenhum material encontrado. Tente outro termo ou categoria.";
    } else {
      resultado.textContent = total === 1 ? "1 material" : `${total} materiais`;
    }
  };

  campo.addEventListener("input", aplicar);

  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      categoria = botao.dataset.filtro;
      botoes.forEach((outro) => outro.setAttribute("aria-pressed", String(outro === botao)));
      aplicar();
    });
  });

  aplicar();
}

iniciarTema();
iniciarMenu();
iniciarFiltros();
