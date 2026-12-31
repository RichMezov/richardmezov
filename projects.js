// Edit this file to add, remove or reorder projects.
// type: "web", "game" or "design". images: the first one is the card picture.
// link is optional: add a live demo or GitHub address and a button appears.
const PROJECTS = [
  {
    type: "web", year: 2023,
    images: ["web-restaurant.webp"],
    tools: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    link: "",
    en: { title: "Restaurant website", text: "Landing page for a client who wanted to promote a restaurant. I adapted a Bootstrap template to the client's content, with menu, events and table booking sections." },
    pt: { title: "Site de restaurante", text: "Página para um cliente que queria divulgar o seu restaurante. Adaptei um modelo Bootstrap ao conteúdo do cliente, com secções de menu, eventos e reserva de mesa." }
  },
  {
    type: "game", year: 2022,
    images: ["game-kofury.webp"],
    tools: ["Unity", "C#", "Inkscape", "GIMP"],
    link: "",
    en: { title: "K.O Fury", text: "Local multiplayer fighting game for PC, with controller support, original 2D characters and a soundtrack." },
    pt: { title: "K.O Fury", text: "Jogo de luta para vários jogadores no mesmo PC, com suporte para comando, personagens 2D originais e banda sonora." }
  },
  {
    type: "design", year: 2021,
    images: ["design-kanduas-1.webp", "design-kanduas-2.webp", "design-kanduas-3.webp", "design-kanduas-4.webp", "design-kanduas-5.webp", "design-kanduas-6.webp"],
    tools: ["Inkscape", "GIMP"],
    link: "",
    en: { title: "Kandúas Bar branding", text: "Visual identity for a bar and restaurant in Cazenga, Luanda: logo, flyers, business cards, menu, uniforms and stamp." },
    pt: { title: "Identidade do Kandúas Bar", text: "Identidade visual de um bar e restaurante no Cazenga, Luanda: logótipo, folhetos, cartões de visita, menu, uniformes e carimbo." }
  },
  {
    type: "web", year: 2024,
    images: ["web-og.webp"],
    tools: ["HTML", "CSS", "JavaScript"],
    link: "",
    en: { title: "Otaku Gamers website", text: "Website for the game development group I co-created. It presents the team and lists our games with download links." },
    pt: { title: "Site dos Otaku Gamers", text: "Site do grupo de desenvolvimento de jogos que ajudei a criar. Apresenta a equipa e os nossos jogos, com links para download." }
  },
  {
    type: "game", year: 2021,
    images: ["game-bounceman.webp"],
    tools: ["Unity", "C#", "Inkscape", "Unity 2D Animation"],
    link: "",
    en: { title: "Bounce Man", text: "Platform game for PC and Android, made with the Otaku Gamers group. The art, animation and soundtrack are all original." },
    pt: { title: "Bounce Man", text: "Jogo de plataformas para PC e Android, feito com o grupo Otaku Gamers. A arte, as animações e a banda sonora são originais." }
  },
  {
    type: "web", year: 2022,
    images: ["web-library.webp"],
    tools: ["HTML", "CSS", "JavaScript", "PHP"],
    link: "",
    en: { title: "Digital library", text: "University team project: an online library where students can search for, read and download books." },
    pt: { title: "Biblioteca digital", text: "Projeto universitário em equipa: uma biblioteca online onde os estudantes podem procurar, ler e descarregar livros." }
  },
  {
    type: "game", year: 2021,
    images: ["game-circuits.webp"],
    tools: ["Unity", "C#", "Inkscape", "GIMP"],
    link: "",
    en: { title: "Learn Electrical Circuits", text: "Learning tool for PC that teaches electrical circuits through lessons, a simulator, exercises and tests." },
    pt: { title: "Aprenda Circuitos Eléctricos", text: "Ferramenta para PC que ensina circuitos elétricos com aulas, simulador, exercícios e provas." }
  },
  {
    type: "design", year: 2023,
    images: ["design-clinic-1.webp", "design-clinic-2.webp", "design-clinic-3.webp", "design-clinic-4.webp"],
    tools: ["Inkscape", "GIMP"],
    link: "",
    en: { title: "Clínica Global Diagnostic", text: "Work made while I was employed at the clinic: billboard, social media posts, football team emblem and website design." },
    pt: { title: "Clínica Global Diagnostic", text: "Trabalhos feitos enquanto estive empregado na clínica: cartaz, publicações para redes sociais, emblema da equipa de futebol e design do site." }
  },
  {
    type: "game", year: 2022,
    images: ["game-fenix.webp"],
    tools: ["Unity", "C#", "Inkscape", "Unity 2D Animation"],
    link: "",
    en: { title: "Fenix Felix", text: "Platform game for PC with original art, four levels and a boss fight." },
    pt: { title: "Fenix Felix", text: "Jogo de plataformas para PC com arte original, quatro níveis e uma luta contra um boss." }
  },
  {
    type: "web", year: 2023,
    images: ["web-monogram.webp"],
    tools: ["HTML", "CSS", "JavaScript"],
    link: "",
    en: { title: "Online shop page (practice)", text: "Practice exercise: I rebuilt the Monogram landing page from Frontend Practice to train layout and detail. The original design is not mine." },
    pt: { title: "Página de loja online (exercício)", text: "Exercício: recriei a página da Monogram, proposta pelo Frontend Practice, para treinar layout e detalhe. O design original não é meu." }
  },
  {
    type: "game", year: 2021,
    images: ["game-charades.webp"],
    tools: ["Unity", "C#", "Inkscape", "GIMP"],
    link: "",
    en: { title: "Charades", text: "Party game for PC and mobile that suggests what to act out, by category, for up to six players." },
    pt: { title: "Charadas", text: "Jogo de grupo para PC e telemóvel que sugere o que representar, por categoria, para até seis jogadores." }
  },
  {
    type: "game", year: 2019,
    images: ["game-banana.webp"],
    tools: ["Unity", "C#", "Inkscape"],
    link: "",
    en: { title: "Banana Ninja Quiz", text: "Pixel-art quiz about databases for PC, with the study material included in the game." },
    pt: { title: "Banana Ninja Quiz", text: "Quiz em pixel art sobre bases de dados, para PC, com a matéria de estudo incluída no jogo." }
  }
];
