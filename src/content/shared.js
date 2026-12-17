// Datos que no cambian con el idioma: enlaces, proyectos y tecnologías.

export const PHONE = '+51 992 449 065';

export const LINKS = {
  email: 'prevencione2@hotmail.com',
  github: 'https://github.com/nickolas543',
  linkedin: 'https://www.linkedin.com/in/nickolas-antonio-almendariz-risco-62429b311/',
};

export const PROJECTS = [
  {
    id: 'muki',
    name: 'Muki Tattoo',
    live: 'https://mukitattos.netlify.app',
    repo: 'https://github.com/nickolas543/Muki-Tattos',
    image: { name: 'muki-mano', small: 600, large: 1200, width: 1200, height: 630 },
  },
  {
    id: 'pool',
    name: 'Smart Pool Guardian',
    repo: 'https://github.com/nickolas543/Smart-Pool-Guardian-App',
    image: { name: 'smart-pool', small: 720, large: 1440, width: 1440, height: 756, at: 'left' },
  },
  {
    id: 'skills',
    name: 'Claude Skills',
    repo: 'https://github.com/nickolas543/Claude-Skills',
    commands: ['/ln-animada', '/github'],
  },
];

// Cada habilidad: nombre y archivo en public/icons.
// Los lenguajes van de más a menos código en sus repositorios públicos (perfil de GitHub, diciembre de 2026).
export const SKILLS = {
  languages: [['CSS', 'css'], ['JavaScript', 'javascript'], ['Java', 'java'], ['HTML', 'html'], ['TypeScript', 'typescript'], ['PowerShell', 'powershell'], ['Python', 'python'], ['C++', 'cpp'], ['C#', 'csharp']],
  frameworks: [['React', 'react'], ['Angular', 'angular'], ['Spring Boot', 'spring'], ['.NET', 'dotnet'], ['Node.js', 'nodejs'], ['Tailwind CSS', 'tailwind'], ['Vite', 'vite']],
  databases: [['PostgreSQL', 'postgresql'], ['MySQL', 'mysql'], ['MongoDB', 'mongodb']],
  tools: [['Git', 'git'], ['GitHub', 'github'], ['npm', 'npm'], ['VS Code', 'vscode'], ['Visual Studio', 'visualstudio'], ['Netlify', 'netlify'], ['Figma', 'figma'], ['Photoshop', 'photoshop']],
};
