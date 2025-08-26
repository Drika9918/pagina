document.addEventListener("DOMContentLoaded", function () {
    // Seleção de todos os elementos
    // Ativar link do menu conforme a página
const currentLocation = window.location.href;
const menuLinks = document.querySelectorAll('.navbar a');
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click", () => nav.classList.toggle("active"));

menuLinks.forEach(link => {
  if (link.href === currentLocation) {
    link.classList.add('active');
  }
});


// Alternar tema claro/escuro
const themeToggle = document.getElementById('theme-button');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  
  // Muda o emoji do botão
  if (document.body.classList.contains('light-theme')) {
    themeButton.textContent = "ri-moon-line change-theme";
  } else {
    themeButton.textContent = "ri-moon-line change-theme";
  }
});
    const slides = document.querySelectorAll(".slide");
    const slideImages = document.querySelectorAll(".slide__img");
    const counterStrip = document.querySelector(".counter-strip");
    const cursor = document.querySelector(".cursor");

    // Novos seletores para a logo e o personagem
    const slideLogos = document.querySelectorAll(".slide__logo");
    const slidePersonagens = document.querySelectorAll(".slide__personagem");

    // Controle do slide atual e do estado de animação
    let currentIndex = 0;
    let isAnimating = false;
  

    // Constantes para direção e duração
    const NEXT = 1;
    const PREV = -1;
    const SLIDE_DURATION = 5;

    // Ativar e definir easings personalizados do GSAP
    gsap.registerPlugin(CustomEase);
    CustomEase.create("textReveal", "0.77, 0, 0.175, 1");
    CustomEase.create("counterSlide", "0.25, 1, 0.5, 1");
    CustomEase.create("zoomIn", "0.16, 1, 0.3, 1");
    CustomEase.create("zoomOut", "0.7, 0, 0.3, 1");
    CustomEase.create("bounceOut", "0.22, 1.2, 0.36, 1");

    // Formata números com zero à esquerda
    function formatNumber(num) {
        return num < 10 ? `0${num}` : `${num}`;
    }

    // Inicializa a faixa do contador numérico
    function initCounterStrip() {
        if (!counterStrip) return;
        counterStrip.innerHTML = "";
        for (let i = 0; i < slides.length; i++) {
            const numberDiv = document.createElement("div");
            numberDiv.className = "counter-number";
            numberDiv.textContent = formatNumber(i + 1);
            counterStrip.appendChild(numberDiv);
        }
        gsap.set(counterStrip, { y: 0 });
    }

    // Chama a inicialização do contador
    initCounterStrip();

    // Anima a logo e o personagem do primeiro slide na entrada
    const firstSlideLogo = slides[0].querySelector(".slide__logo");
    const firstSlidePersonagem = slides[0].querySelector(".slide__personagem");
    if (firstSlideLogo) {
        gsap.fromTo(firstSlideLogo, { x: "100%", opacity: 0 }, { x: "0%", opacity: 1, duration: 1.8, delay: 0.5, ease: "textReveal" });
    }
    if (firstSlidePersonagem) {
        gsap.fromTo(firstSlidePersonagem, { x: "-100%", opacity: 0 }, { x: "0%", opacity: 1, duration: 1.8, delay: 0.7, ease: "textReveal" });
    }

    // Anima a mudança do contador lateral
    function animateCounter(targetIndex, timeline) {
        const targetY = -targetIndex * 1.2;
        if (counterStrip) {
            timeline.to(counterStrip, {
                y: `${targetY}rem`,
                duration: SLIDE_DURATION,
                ease: "counterSlide"
            }, 0.2);
        }
    }

    // Função principal de navegação entre slides
    function navigate(direction) {
        if (isAnimating) return;

        const prevIndex = currentIndex;
        currentIndex =
            direction === NEXT
                ? (currentIndex < slides.length - 1 ? currentIndex + 1 : 0)
                : (currentIndex > 0 ? currentIndex - 1 : slides.length - 1);

        performNavigation(prevIndex, currentIndex, direction);
    }

    // Executa a animação completa da transição de slides
    function performNavigation(prevIndex, nextIndex, direction) {
        isAnimating = true;

        const currentSlide = slides[prevIndex];
        const currentImage = slideImages[prevIndex];
        const currentLogo = slideLogos[prevIndex];
        const currentPersonagem = slidePersonagens[prevIndex];

        const nextSlide = slides[nextIndex];
        const nextImage = slideImages[nextIndex];
        const nextLogo = slideLogos[nextIndex];
        const nextPersonagem = slidePersonagens[nextIndex];

        const tl = gsap.timeline({
            defaults: { duration: SLIDE_DURATION, ease: "power2.inOut" },
            onComplete: () => {
                gsap.set(currentSlide, { visibility: "hidden" });
                currentSlide.classList.remove("active");
                nextSlide.classList.add("active");
                isAnimating = false;
            }
        });

        animateCounter(nextIndex, tl);

        const zoomDirection = direction === NEXT ? 1 : -1;

        // Animação de saída dos elementos
        tl.to(currentLogo, { x: direction === NEXT ? "-100%" : "100%", opacity: 0, duration: 0.7, ease: "power2.in" }, 0);
        tl.to(currentPersonagem, { x: direction === NEXT ? "-100%" : "100%", opacity: 0, duration: 0.7, ease: "power2.in" }, 0);

        tl.to(currentSlide, { scale: zoomDirection === 1 ? 1.2 : 0.7, opacity: 0, ease: "zoomOut" }, 0.2);
        tl.to(currentImage, { scale: zoomDirection === 1 ? 0.8 : 1.3, ease: "zoomOut" }, 0.2);

        // Prepara os elementos do próximo slide para a entrada
        gsap.set(nextSlide, { visibility: "visible", scale: zoomDirection === 1 ? 0.7 : 1.3, opacity: 0, transformOrigin: "center center" });
        gsap.set(nextImage, { scale: zoomDirection === 1 ? 1.3 : 0.8, opacity: 0.5 });
        gsap.set(nextLogo, { x: direction === NEXT ? "100%" : "-100%", opacity: 0 });
        gsap.set(nextPersonagem, { x: direction === NEXT ? "100%" : "-100%", opacity: 0 });

        // Animação de entrada dos elementos
        tl.to(nextSlide, { scale: 1, opacity: 1, ease: "bounceOut" }, 0.4);
        tl.to(nextImage, { scale: 1, opacity: 1, ease: "zoomIn" }, 0.4);

        tl.to(nextLogo, { x: "0%", opacity: 1, duration: 1, ease: "bounceOut" }, 0.7);
        tl.to(nextPersonagem, { x: "0%", opacity: 1, duration: 1, ease: "bounceOut" }, 0.8);
    }

    // Cursor personalizado
    let hoverTimeout=null;
    if (cursor) {
        document.addEventListener("mousemove", (e) => {
            gsap.to(cursor, {
                left: e.clientX,
                top: e.clientY,
                duration: 0.2,
                ease: "power2.out"
            });

            cursor.classList.add("active");

            if (e.clientX < window.innerWidth / 2) {
                cursor.classList.remove("next");
                cursor.classList.add("prev");
            } else {
                cursor.classList.remove("prev");
                cursor.classList.add("next");
            }

            clearTimeout(window.cursorTimeout);
            window.cursorTimeout = setTimeout(() => {
                cursor.classList.remove("active");
            }, 2000);

            // Lógica de navegação no hover
            clearTimeout(hoverTimeout);
            hoverTimeout = setTimeout(() => {
                if (e.clientX < window.innerWidth / 2) {
                    navigate(PREV);
                } else {
                    navigate(NEXT);
                }
            }, 300);
        });
    }

    // Setas do teclado
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            navigate(NEXT);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            navigate(PREV);
        }
    });
    
});
