/* ===== MENSAGEM AO CARREGAR A PÁGINA ===== /
console.log("Portfólio carregado com sucesso!");

/ ===== SCROLL SUAVE NO MENU ===== /
// Seleciona todos os links do menu
const menuLinks = document.querySelectorAll("nav a");

menuLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault(); // Impede o comportamento padrão do link

        const id = this.getAttribute("href"); // Pega o #id do link
        const section = document.querySelector(id); // Seleciona a seção correspondente

        section.scrollIntoView({
            behavior: "smooth"
        });
    });
});

/ ===== DESTAQUE NA SEÇÃO VISÍVEL ===== /
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let scrollPosition = window.scrollY;

    sections.forEach(section => {
        if (
            scrollPosition >= section.offsetTop - 100 &&
            scrollPosition < section.offsetTop + section.offsetHeight
        ) {
            section.style.border = "2px solid #00bcd4";
        } else {
            section.style.border = "none";
        }
    });
});

/ ===== ALERTA AO CLICAR NOS PROJETOS ===== */
const projetos = document.querySelectorAll("article a");

projetos.forEach(projeto => {
    projeto.addEventListener("click", () => {
        alert("Você clicou para ver um projeto!");
    });
});