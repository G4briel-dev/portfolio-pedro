import { useState } from 'react';
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Github, Linkedin,
  Mail, Menu, Moon, Sun, X, Terminal, UserRound, FolderCode, Sparkles
} from 'lucide-react';
import profilePhoto from './assets/pedro.webp';

const projects = [
  {
    number: '01', title: 'Sabrina Santos Advocacia', category: 'Landing page · Institucional',
    description: 'Site institucional para uma profissional da área jurídica, com apresentação dos serviços, áreas de atuação, perguntas frequentes e canais de contato.',
    stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://g4briel-dev.github.io/Advogacia/',
    label: 'Projeto publicado'
  },
  {
    number: '02', title: 'Sthefany Gagliardi Beauty Studio', category: 'Landing page · Beleza',
    description: 'Página de apresentação para um estúdio de beleza, com foco na identidade visual, serviços, experiência do cliente e agendamento pelo WhatsApp.',
    stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://g4briel-dev.github.io/sthefany_gagliardi_landing/',
    label: 'Projeto publicado'
  },
  {
    number: '03', title: 'Espaço Giovanna Lima', category: 'Landing page · Beleza',
    description: 'Landing page para um espaço de beleza, organizada para apresentar o ambiente, os serviços, uma galeria de inspiração e informações de contato.',
    stack: ['HTML', 'CSS', 'JavaScript'], url: 'https://g4briel-dev.github.io/espaco-giovanna-lima/',
    label: 'Projeto publicado'
  }
];

const skills = [
  { name: 'HTML5', detail: 'Estruturação semântica', icon: '5' },
  { name: 'CSS3', detail: 'Layouts e responsividade', icon: '#' },
  { name: 'JavaScript', detail: 'Interatividade e lógica', icon: 'JS' },
  { name: 'React', detail: 'Interfaces por componentes', icon: '⚛' },
  { name: 'Node.js', detail: 'Desenvolvimento backend', icon: 'N' },
  { name: 'Git & GitHub', detail: 'Versionamento de código', icon: '⌘' }
];

const navigation = [
  { id: 'inicio', label: 'Início', icon: Terminal },
  { id: 'sobre', label: 'Sobre', icon: UserRound },
  { id: 'habilidades', label: 'Skills', icon: Code2 },
  { id: 'projetos', label: 'Projetos', icon: FolderCode },
  { id: 'contato', label: 'Contato', icon: Mail }
];

export default function App() {
  // Guarda o tema atual. O tema inicial é escuro.
  const [theme, setTheme] = useState('dark');
  // Controla a abertura do menu lateral em telas pequenas.
  const [menuOpen, setMenuOpen] = useState(false);

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark');
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  const ThemeIcon = theme === 'dark' ? Sun : Moon;

  return (
    <div className={`app ${theme}`}>
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="Pedro Gabriel, início">
          <span className="brand-mark"><Code2 size={21} /></span>
          <span>pedro<span className="brand-muted">.dev</span></span>
        </a>

        <div className="sidebar-caption">MENU PRINCIPAL</div>
        <nav className="side-nav" aria-label="Navegação principal">
          {navigation.map(({ id, label, icon: Icon }) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="social-links">
            <a href="https://github.com/G4briel-dev" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/pedro-gabriel77/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="mailto:contato@seudominio.com" aria-label="Enviar e-mail"><Mail size={18} /></a>
          </div>
          <div className="availability"><span className="status-dot" /> Aberto a oportunidades</div>
          <small>© {new Date().getFullYear()} Pedro Gabriel</small>
        </div>
      </aside>

      {menuOpen && <button className="mobile-scrim" onClick={closeMenu} aria-label="Fechar menu" />}

      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu size={20} /></button>
          <div className="breadcrumb"><span>workspace</span><span className="breadcrumb-slash">/</span><strong>portfolio</strong></div>
          <div className="topbar-actions">
            <span className="topbar-status"><span className="status-dot" /> disponível para projetos</span>
            <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Alternar tema" title="Alternar tema"><ThemeIcon size={19} /></button>
          </div>
        </header>

        <section className="hero section-anchor" id="inicio">
          <div className="hero-copy panel">
            <div className="window-dots"><i /><i /><i /></div>
            <div className="terminal-line"><span>pedro@dev</span>:~$ whoami</div>
            <p className="hero-title">Olá, eu sou <span>Pedro Gabriel</span><b className="cursor">_</b></p>
            <p className="hero-description">Desenvolvedor web em evolução, apaixonado por criar experiências digitais modernas, funcionais e responsivas.</p>
            <div className="terminal-prompt"><span>$</span> construindo o próximo projeto<span className="cursor">_</span></div>
            <div className="tech-pills">
              {['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js'].map((tech) => <span key={tech}><Code2 size={13} />{tech}</span>)}
            </div>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">Ver projetos <ArrowUpRight size={16} /></a>
              <a className="button button-quiet" href="#contato">Entrar em contato <ArrowDown size={15} /></a>
            </div>
          </div>

          <div className="profile-panel panel">
            <div className="profile-image-wrap"><img src={profilePhoto} alt="Pedro Gabriel sentado em seu ambiente de estudos" /></div>
            <div className="profile-overlay">
              <span className="profile-tag"><Sparkles size={13} /> perfil.dev</span>
              <p>Transformando ideias<br />em experiências digitais<span className="code-green">.</span></p>
            </div>
            <div className="profile-index">01 — 05</div>
          </div>
        </section>

        <section className="about-skills section-anchor" id="sobre">
          <article className="content-panel panel about-panel">
            <div className="section-kicker">// UM POUCO SOBRE MIM</div>
            <h2>Desenvolvimento com intenção<span className="accent">.</span></h2>
            <p>Sou desenvolvedor web e gosto de transformar ideias em páginas claras, bonitas e fáceis de usar. Tenho trabalhado na construção de landing pages e interfaces, buscando evoluir tanto na parte visual quanto na lógica das aplicações.</p>
            <p>Atualmente, estudo e pratico tecnologias do ecossistema web, com interesse em desenvolvimento front-end e também em ampliar meus conhecimentos de back-end.</p>
            <a className="text-link" href="#contato">Vamos conversar <ArrowUpRight size={15} /></a>
          </article>

          <article className="content-panel panel skills-panel section-anchor" id="habilidades">
            <div className="section-kicker">// STACK & FERRAMENTAS</div>
            <h2>Tecnologias que estudo<span className="accent">.</span></h2>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-icon">{skill.icon}</div>
                  <div><strong>{skill.name}</strong><small>{skill.detail}</small></div>
                  <span className="skill-check">↗</span>
                </div>
              ))}
            </div>
            <p className="skills-note">Conhecimentos em desenvolvimento contínuo — sem níveis de domínio inventados.</p>
          </article>
        </section>

        <section className="projects-section section-anchor" id="projetos">
          <div className="section-heading">
            <div><div className="section-kicker">// TRABALHOS SELECIONADOS</div><h2>Projetos em destaque<span className="accent">.</span></h2></div>
            <span className="project-count">03 projetos publicados</span>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card panel" key={project.number}>
                <div className="project-card-top"><span className="project-number">{project.number} / 03</span><span className="project-label"><span className="status-dot" />{project.label}</span></div>
                <div className="project-visual"><div className="browser-bar"><span /><span /><span /><small>{project.title.toLowerCase().replaceAll(' ', '-')}.site</small></div><div className="browser-content"><div className="browser-line long" /><div className="browser-line medium" /><div className="browser-blocks"><i /><i /><i /></div><div className="browser-button" /></div><Code2 className="project-visual-icon" size={34} /></div>
                <div className="project-info"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p>
                  <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer">Visitar projeto <ArrowUpRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section section-anchor panel" id="contato">
          <div><div className="section-kicker">// PRÓXIMO PASSO</div><h2>Tem uma ideia?<br /><span>Vamos construir.</span></h2><p>Estou aberto a conversar sobre projetos, oportunidades e colaborações.</p></div>
          <a className="button button-primary contact-button" href="mailto:SEU_EMAIL_AQUI">Fale comigo <ArrowUpRight size={17} /></a>
        </section>

        <footer className="footer"><span>Projetado e desenvolvido por Pedro Gabriel.</span><span>Feito com React <span className="accent">♥</span></span></footer>
      </main>
    </div>
  );
}
