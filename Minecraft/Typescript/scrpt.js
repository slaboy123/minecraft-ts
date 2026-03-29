class Renderer {
  static render(root, component) {
    root.innerHTML = component.render();
    component.mount?.();
  }
}

const Utils = {
  smoothScroll(selector) {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  }
};

class Header {
  render() {
    return `
      <header class="header">
        <div class="container">
          <h1>Minecraft World</h1>
          <nav>
            <a href="#home">Home</a>
            <a href="#features">Recursos</a>
            <a href="#about">Sobre</a>
          </nav>
        </div>
      </header>
    `;
  }

  mount() {
    document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', (e) => {
        const target = e.target.getAttribute('href');
        if (target?.startsWith('#')) {
          e.preventDefault();
          Utils.smoothScroll(target);
        }
      });
    });
  }
}

class Hero {
  render() {
    return `
      <section class="hero" id="home">
        <div class="container">
          <h2>Explore, Construa e Sobreviva</h2>
          <p>Entre em um mundo infinito onde sua criatividade é o único limite.</p>
          <button id="cta">Jogar Agora</button>
        </div>
      </section>
    `;
  }
  mount() {
    document.getElementById('cta')?.addEventListener('click', () => {
      alert('🚀 Entrando no mundo de Minecraft...');
    });
  }
}

class Features {
  render() {
    return `
      <section class="features" id="features">
        <div class="container">
          <h2>Recursos</h2>
          <div class="cards">
            <div class="card"><h3>Construção</h3></div>
            <div class="card"><h3>Exploração</h3></div>
            <div class="card"><h3>Sobrevivência</h3></div>
          </div>
        </div>
      </section>
    `;
  }
  mount() {
    const cards = document.querySelectorAll('.card');
    const reveal = () => {
      const trigger = window.innerHeight * 0.85;
      cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < trigger) {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }
      });
    };
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = '0.5s ease';
    });
    window.addEventListener('scroll', reveal);
    reveal();
  }
}

class Footer {
  render() {
    return `
      <footer class="footer">
        <p>© 2026 Minecraft Landing Page</p>
      </footer>
    `;
  }
}

class App {
  constructor() {
    this.components = [new Header(), new Hero(), new Features(), new Footer()];
  }
  render() {
    return this.components.map(c => c.render()).join('');
  }
  mount() {
    this.components.forEach(c => c.mount?.());
  }
}

const styles = `
:root { --bg: #0f172a; --surface: #1e293b; --accent: #22c55e; }
* { margin: 0; padding: 0; box-sizing: border-box; font-family: system-ui; }
body { background: var(--bg); color: white; }
.container { max-width: 1100px; margin: auto; padding: 20px; text-align: center; }
.header { background: black; }
nav { display: flex; justify-content: center; gap: 20px; }
.hero { height: 80vh; display: flex; align-items: center; justify-content: center; background: url('https://wallpaperaccess.com/full/171177.jpg') center/cover; }
button { margin-top: 20px; padding: 12px 24px; background: var(--accent); border: none; cursor: pointer; }
.features { padding: 50px 20px; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
.card { background: var(--surface); padding: 20px; }
.footer { padding: 20px; background: #020617; }
`;

function injectStyles(styleString) {
  const style = document.createElement('style');
  style.textContent = styleString;
  document.head.appendChild(style);
}

function bootstrap() {
  const root = document.getElementById('app');
  if (!root) {
    console.error('Elemento #app não encontrado');
    return;
  }
  injectStyles(styles);
  Renderer.render(root, new App());
  console.log('🔥 App inicializado com sucesso');
}

document.addEventListener('DOMContentLoaded', bootstrap);
