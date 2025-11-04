console.log("✅ script.js foi carregado com sucesso!");

// ------------------------ EFEITO DE DIGITAÇÃO NO TÍTULO ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const titulo = document.querySelector(".titulo");
  if (titulo) {
    const textoOriginal = titulo.textContent;
    titulo.textContent = "";
    let i = 0;
    function digitar() {
      if (i < textoOriginal.length) {
        titulo.textContent += textoOriginal.charAt(i);
        i++;
        setTimeout(digitar, 100);
      }
    }
    digitar();
  }
});

// ------------------------ EFEITO DE DESTAQUE NOS BOTÕES ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const botoes = document.querySelectorAll(".sobrenosbtn, .botao-menu, button");
  botoes.forEach(botao => {
    botao.addEventListener("mouseover", () => {
      botao.style.boxShadow = "0 0 15px rgba(173, 73, 225, 0.8)";
      botao.style.transform = "scale(1.15)";
    });
    botao.addEventListener("mouseout", () => {
      botao.style.boxShadow = "none";
      botao.style.transform = "scale(1)";
    });
  });
});

// ------------------------ TRANSIÇÃO SUAVE ENTRE PÁGINAS ------------------------
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");

  const links = document.querySelectorAll("a");
  links.forEach(link => {
    if (link.getAttribute("href") && link.getAttribute("href").endsWith(".html")) {
      link.addEventListener("click", e => {
        e.preventDefault();
        const destino = link.href;
        document.body.classList.remove("fade-in");
        document.body.classList.add("fade-out");
        setTimeout(() => {
          window.location.href = destino;
        }, 400);
      });
    }
  });
});

// ------------------------ BRILHOS ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("brilhos");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const img = document.querySelector(".imagem-mulher");

  function ajustarTamanho() {
    canvas.width = img.clientWidth;
    canvas.height = img.clientHeight;
  }

  ajustarTamanho();
  window.addEventListener("resize", ajustarTamanho);

  const brilhos = Array.from({ length: 80 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1.2,
    o: Math.random() * 0.6 + 0.4,
    vel: Math.random() * 0.03 + 0.01
  }));

  let hue = 1500;
  canvas.addEventListener("mousemove", e => {
    const xPercent = e.offsetX / canvas.width;
    hue = 260 + xPercent * 100;
  });

  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    brilhos.forEach(b => {
      const gradiente = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 2);
      gradiente.addColorStop(0, `hsla(${hue}, 100%, 90%, ${b.o})`);
      gradiente.addColorStop(1, `hsla(${hue}, 100%, 70%, 0)`);

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = gradiente;
      ctx.fill();

      b.o += b.vel;
      if (b.o > 1 || b.o < 0.3) b.vel *= -1;
    });
    requestAnimationFrame(animar);
  }

  animar();
});

// ------------------------ ANIMAÇÃO AO ROLAR BRILHO ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".scroll-reveal");

  function revelarAoRolar() {
    const alturaJanela = window.innerHeight;
    elementos.forEach(el => {
      const topo = el.getBoundingClientRect().top;
      if (topo < alturaJanela - 100) {
        el.classList.add("visivel");
      }
    });
  }

  window.addEventListener("scroll", revelarAoRolar);
  revelarAoRolar();
});

// ------------------------ EXPANSÃO DOS HÁBITOS ------------------------
document.addEventListener("DOMContentLoaded", () => {
  const habitos = document.querySelectorAll(".habito");

  habitos.forEach(habito => {
    habito.addEventListener("click", () => {
      habitos.forEach(h => h.classList.remove("expandido"));
      habito.classList.add("expandido");
    });
  });
});
