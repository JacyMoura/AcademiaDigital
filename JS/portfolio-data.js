/* =========================================================
   Academia Digital - portfolio-data.js
   Dados usados pela página portfolio-detalhe.html para
   apresentar o conteúdo particular de cada item do portfólio.
   ========================================================= */
var PORTFOLIO_ITEMS = [
  {
    id: 1,
    categoria: 'Artigo',
    titulo: 'O impacto da tecnologia na educação moderna',
    imagem: '../GALERIA/tecnologia.jpg',
    autor: 'Carlos Oliveira',
    data: '14 Março, 2024',
    resumo: 'Como as ferramentas digitais estão a redesenhar a sala de aula tradicional.',
    conteudo: [
      'A tecnologia deixou de ser um simples apoio ao ensino para se tornar parte estrutural da forma como aprendemos. Salas de aula híbridas, plataformas de gestão de aprendizagem e conteúdos multimédia mudaram a relação entre professores e alunos.',
      'Este artigo analisa estudos de caso de instituições que adotaram modelos de ensino digital, mostrando ganhos em engajamento, personalização do ensino e acesso a conteúdos de qualidade em regiões remotas.',
      'Por fim, discutem-se os desafios ainda existentes: a infraestrutura de internet, a formação contínua de professores e a necessidade de políticas públicas que acompanhem esta transformação.'
    ]
  },
  {
    id: 2,
    categoria: 'Tese',
    titulo: 'Inteligência artificial e aprendizagem profunda',
    imagem: '../GALERIA/ia.jpg',
    autor: 'Beatriz Fernandes',
    data: '02 Abril, 2024',
    resumo: 'Uma investigação sobre redes neuronais aplicadas à personalização do ensino.',
    conteudo: [
      'Esta tese explora como algoritmos de aprendizagem profunda podem identificar padrões de dificuldade em alunos e sugerir percursos de estudo personalizados.',
      'Foram analisados três modelos distintos de rede neuronal, comparando a sua precisão na previsão do desempenho académico com base em dados históricos de utilização de uma plataforma de ensino.',
      'Os resultados indicam ganhos significativos na retenção de conteúdo quando os percursos de aprendizagem são adaptados automaticamente às necessidades de cada estudante.'
    ]
  },
  {
    id: 3,
    categoria: 'Livro',
    titulo: 'Fundamentos da pesquisa científica',
    imagem: '../GALERIA/cientifico.jpg',
    autor: 'Ricardo Mendes',
    data: '20 Fevereiro, 2024',
    resumo: 'Um guia essencial sobre metodologia e rigor científico para novos investigadores.',
    conteudo: [
      'Este livro apresenta, de forma acessível, os princípios fundamentais da metodologia científica: formulação de hipóteses, desenho experimental, recolha e análise de dados.',
      'Cada capítulo inclui exemplos práticos retirados de diferentes áreas do conhecimento, ajudando o leitor a aplicar os conceitos ao seu próprio projeto de investigação.',
      'É uma leitura recomendada para estudantes de licenciatura e mestrado que estejam a dar os primeiros passos na produção científica.'
    ]
  },
  {
    id: 4,
    categoria: 'Projeto',
    titulo: 'Plataforma de ensino colaborativo',
    imagem: '../GALERIA/pesquisando.jpg',
    autor: 'Mariana Lima',
    data: '11 Maio, 2024',
    resumo: 'Um projeto que conecta estudantes e professores em ambientes de aprendizagem partilhados.',
    conteudo: [
      'O projeto propõe uma plataforma onde grupos de estudo podem partilhar notas, documentos e cronogramas em tempo real, promovendo a aprendizagem colaborativa.',
      'Foram implementadas funcionalidades como quadros partilhados, chats temáticos e sistema de avaliação entre pares.',
      'Os testes piloto, realizados com três turmas universitárias, mostraram um aumento na participação dos estudantes e na qualidade dos trabalhos entregues em grupo.'
    ]
  },
  {
    id: 5,
    categoria: 'Artigo',
    titulo: 'Métodos de estudo e produtividade',
    imagem: '../GALERIA/metodos.jpg',
    autor: 'Ana Costa',
    data: '05 Junho, 2024',
    resumo: 'Técnicas comprovadas cientificamente para otimizar o tempo de estudo.',
    conteudo: [
      'Este artigo reúne técnicas como a repetição espaçada, o método Pomodoro e a prática de recuperação ativa, todas com evidência científica sobre a sua eficácia.',
      'São apresentadas orientações práticas de como aplicar cada método consoante o tipo de conteúdo a estudar e o tempo disponível.',
      'O artigo termina com um plano semanal exemplo, adaptável a diferentes rotinas de estudo.'
    ]
  },
  {
    id: 6,
    categoria: 'Tese',
    titulo: 'Análise de dados na educação',
    imagem: '../GALERIA/livro-azul 3.jpg',
    autor: 'João Santos',
    data: '18 Junho, 2024',
    resumo: 'Como o uso de dados educacionais pode melhorar a tomada de decisão institucional.',
    conteudo: [
      'A tese examina como instituições de ensino podem usar dashboards de dados para identificar precocemente alunos em risco de abandono escolar.',
      'É proposto um modelo de recolha e tratamento de dados que respeita a privacidade dos estudantes, alinhado com boas práticas de proteção de dados.',
      'Os resultados apontam para uma redução na taxa de abandono quando as intervenções são feitas com base em indicadores objetivos e não apenas em perceção subjetiva dos docentes.'
    ]
  },
  {
    id: 7,
    categoria: 'Livro',
    titulo: 'Psicologia da aprendizagem aplicada',
    imagem: '../GALERIA/livro-azul2.jpg',
    autor: 'Fernanda Lima',
    data: '22 Junho, 2024',
    resumo: 'Como funcionam a memória, a motivação e a atenção no processo de aprender.',
    conteudo: [
      'Este livro explica, com linguagem acessível, os principais mecanismos cognitivos envolvidos na aprendizagem, incluindo memória de trabalho e memória de longo prazo.',
      'Aborda também o papel da motivação intrínseca e extrínseca no desempenho académico, com sugestões práticas para educadores.',
      'Inclui exercícios de autoavaliação para o leitor identificar o seu próprio estilo de aprendizagem.'
    ]
  },
  {
    id: 8,
    categoria: 'Projeto',
    titulo: 'Biblioteca digital acessível',
    imagem: '../GALERIA/livros-brancos.jpg',
    autor: 'Carlos Oliveira',
    data: '01 Julho, 2024',
    resumo: 'Um projeto de acessibilidade para leitores com necessidades visuais especiais.',
    conteudo: [
      'O projeto desenvolveu um leitor digital compatível com tecnologias assistivas, incluindo leitores de ecrã e ajuste automático de contraste.',
      'Foram testados formatos de e-book acessíveis (EPUB3) com navegação estruturada por capítulos e secções.',
      'A iniciativa resultou num aumento de mais de 40% no uso da biblioteca digital por parte de utilizadores com deficiência visual.'
    ]
  },
  {
    id: 9,
    categoria: 'Artigo',
    titulo: 'Sustentabilidade nas instituições académicas',
    imagem: '../GALERIA/mao.jpg',
    autor: 'Beatriz Fernandes',
    data: '09 Julho, 2024',
    resumo: 'Boas práticas ambientais aplicadas em campus universitários.',
    conteudo: [
      'O artigo apresenta um levantamento de práticas sustentáveis adotadas por universidades, desde a gestão de resíduos até à eficiência energética dos campus.',
      'São destacados projetos de estudantes que aplicaram conhecimento académico na resolução de problemas ambientais locais.',
      'Conclui-se que o envolvimento da comunidade académica é determinante para o sucesso de qualquer política de sustentabilidade institucional.'
    ]
  }
];
