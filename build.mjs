// Gera index.html a partir do conteúdo abaixo:  node build.mjs
import { writeFileSync } from 'node:fs';

const icon = (name, size) =>
  `<img src="assets/icons/${name}.svg" width="${size}" height="${size}" alt="">`;

const logo = (dark = false) => `<a class="logo${dark ? ' logo--dark' : ''}" href="#topo" aria-label="Barbieri Neuropsicólogo — início">
  <span class="logo__seal" aria-hidden="true"><span class="logo__ring">B</span></span>
  <span class="logo__name" aria-hidden="true"><b>Barbieri</b><small>NEUROPSICÓLOGO</small></span>
</a>`;

const wa = (label, cls, ic) =>
  `<a class="btn ${cls}" href="#agendar" data-whatsapp>${ic ? icon(ic, 20) : ''}<span>${label}</span></a>`;

const head = (eyebrow, title, lead) => `<header class="section-head">
  <p class="eyebrow">${eyebrow}</p>
  <h2>${title}</h2>${lead ? `\n  <p class="lead">${lead}</p>` : ''}
</header>`;

const indicacoes = [
  ['Esquecimentos frequentes', 'Dificuldade para lembrar compromissos, nomes ou conversas recentes.'],
  ['Dificuldade de atenção e organização', 'Suspeita de TDAH na vida adulta ou queda de rendimento no trabalho e nos estudos.'],
  ['Mudanças cognitivas no envelhecimento', 'Diferenciar o envelhecimento esperado de quadros que exigem acompanhamento.'],
  ['Após AVC, traumatismo ou doença neurológica', 'Identificar funções preservadas e prejudicadas para orientar a reabilitação.'],
  ['Encaminhamento médico', 'Solicitação de neurologista, psiquiatra ou geriatra para apoiar o diagnóstico.'],
  ['Dúvida diagnóstica', 'Esclarecer hipóteses como TDAH, TEA em adultos ou transtornos de aprendizagem.'],
];

const servicos = [
  ['Avaliação neuropsicológica de adultos', 'Investigação de atenção, memória, funções executivas, linguagem e aspectos emocionais.',
    ['Queixas de atenção e memória', 'Hipóteses de TDAH e TEA', 'Apoio a decisões clínicas e ocupacionais']],
  ['Avaliação neuropsicológica de idosos', 'Exame das funções cognitivas com instrumentos e ritmo adequados à idade.',
    ['Queixas de memória', 'Rastreio de declínio cognitivo', 'Acompanhamento evolutivo']],
  ['Orientação a familiares e cuidadores', 'Explicação dos resultados e das condutas recomendadas para o dia a dia.',
    ['Devolutiva conjunta', 'Orientações práticas', 'Encaminhamentos, quando necessários']],
];

const etapas = [
  ['Contato inicial', 'Você envia uma mensagem e recebe as informações sobre o processo, os valores e os horários.'],
  ['Entrevista', 'Conversa sobre a queixa, o histórico de saúde e a rotina. Familiares podem participar, quando indicado.'],
  ['Sessões de avaliação', 'Aplicação de testes e tarefas padronizadas, em encontros presenciais.'],
  ['Devolutiva e laudo', 'Explicação dos resultados em linguagem clara e entrega do laudo, com orientações e encaminhamentos.'],
];

// A primeira resposta vem do Figma; as demais são rascunhos a revisar.
const faq = [
  ['Quanto tempo dura a avaliação?', 'Depende da queixa e da idade. O número de sessões é informado após a entrevista inicial.'],
  ['Preciso de encaminhamento médico?', 'Envie uma mensagem descrevendo a sua queixa para confirmar se o seu caso pede encaminhamento.'],
  ['O atendimento aceita convênio?', 'Envie uma mensagem para confirmar os valores, as formas de pagamento e as opções de convênio ou reembolso.'],
  ['Um familiar pode acompanhar?', 'Sim. Familiares podem participar da entrevista, quando indicado.'],
  ['O que recebo ao final?', 'A explicação dos resultados em linguagem clara e o laudo, com orientações e encaminhamentos.'],
];

const credenciais = [
  ['CRP 06/191487', 'Registro profissional ativo'],
  ['Docente universitário', 'Graduação e pós-graduação'],
  ['Santo André, SP', 'Atendimento presencial'],
  ['Laudo conforme o CFP', 'Resolução CFP nº 06/2019'],
];

const nav = [['#atendimento', 'Atendimento'], ['#como-funciona', 'Como funciona'], ['#sobre', 'Sobre'], ['#duvidas', 'Dúvidas']];

const toggle = (id, title, text, attrs = '') => `<label class="category">
  <span><b>${title}</b><span id="${id}-desc">${text}</span></span>
  <input type="checkbox" role="switch" class="toggle" id="${id}" aria-label="${title}" aria-describedby="${id}-desc" ${attrs}>
</label>`;

const cookies = `<section class="cookie-banner" id="cookie-banner" aria-labelledby="cookie-title" hidden>
  <div class="cookie-banner__text">
    <h2 id="cookie-title">Uso de cookies</h2>
    <p>Utilizamos cookies necessários ao funcionamento do site e, com a sua autorização, cookies de medição e de publicidade. Você pode alterar a escolha a qualquer momento.</p>
    <a href="privacidade.html">Política de Privacidade</a>
  </div>
  <div class="cookie-banner__actions">
    <button type="button" class="btn btn--primary" data-consent="reject">Recusar</button>
    <button type="button" class="btn btn--primary" data-consent="accept">Aceitar</button>
    <button type="button" class="text-link" data-open-preferences>Personalizar</button>
  </div>
</section>

<dialog class="cookie-dialog" id="cookie-dialog" aria-labelledby="prefs-title">
  <div class="cookie-dialog__head">
    <h2 id="prefs-title" tabindex="-1" autofocus>Preferências de cookies</h2>
    <p>Escolha quais categorias autoriza. Os cookies necessários não podem ser desativados.</p>
  </div>
  <div class="categories">
    ${toggle('necessary', 'Necessários', 'Garantem o funcionamento do site e o registro da sua escolha. Sempre ativos.', 'checked disabled')}
    ${toggle('measurement', 'Medição', 'Permitem contar visitas e contatos iniciados, de forma agregada.')}
    ${toggle('ads', 'Publicidade', 'Permitem medir o resultado de anúncios no Google.')}
  </div>
  <div class="cookie-dialog__actions">
    <button type="button" class="btn btn--secondary" data-consent="reject">Recusar todos</button>
    <button type="button" class="btn btn--primary" data-consent="save">Salvar escolhas</button>
  </div>
  <a class="cookie-dialog__privacy" href="privacidade.html">Política de Privacidade</a>
</dialog>`;

const page = ({ title, description, body }) => `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- Remover o noindex quando fotos, contato e textos estiverem finalizados. -->
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#f7f3ec">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/cormorant-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/dm-sans-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="styles.css">
  <script src="config.js" defer></script>
  <script src="main.js" defer></script>
</head>
<body id="topo">
${body}

${cookies}
</body>
</html>
`;

const footer = (base = '') => `<footer class="footer">
  <div class="wrap footer__inner">
    <div class="footer__top">
      ${logo(true).replace('#topo', base || '#topo')}
      <nav class="footer__links" aria-label="Rodapé">
        <a href="${base}#atendimento">Atendimento</a>
        <a href="${base}#sobre">Sobre</a>
        <a href="${base}#duvidas">Dúvidas</a>
        <a href="privacidade.html">Privacidade</a>
        <button type="button" data-open-preferences>Cookies</button>
      </nav>
    </div>
    <p class="footer__urgency">Este site não oferece atendimento de urgência. Em situação de crise, ligue <a href="tel:188">188</a> (CVV) ou <a href="tel:192">192</a> (SAMU).</p>
    <p class="footer__copy">© 2026 André Peres Barbieri · Psicólogo · CRP 06/191487</p>
  </div>
</footer>`;

const home = `<header class="topbar">
  <div class="wrap topbar__inner">
    ${logo()}
    <nav class="topbar__nav" aria-label="Principal">
      ${nav.map(([h, t]) => `<a class="topbar__link" href="${h}">${t}</a>`).join('\n      ')}
      <a class="btn btn--primary btn--compact" href="#agendar" data-whatsapp>Agendar<span class="wide-only">&nbsp;avaliação</span></a>
    </nav>
  </div>
</header>

<main>
<section class="hero wrap">
  <div class="hero__text">
    <p class="eyebrow">Neuropsicologia · Adultos e idosos</p>
    <h1>Avaliação neuropsicológica para adultos e idosos</h1>
    <p class="lead">Investigação de memória, atenção e outras funções cognitivas, com devolutiva em linguagem clara e laudo fundamentado. Atendimento presencial em Santo André.</p>
    <div class="hero__actions" id="hero-actions">
      ${wa('Agendar pelo WhatsApp', 'btn--primary', 'chat')}
      <a class="btn btn--secondary" href="#como-funciona">Como funciona</a>
    </div>
    <p class="hero__credential">${icon('check-18', 18)}<span>André Peres Barbieri · Psicólogo · CRP 06/191487</span></p>
  </div>
  <div class="photo photo--hero">Fotografia profissional</div>
</section>

<section class="band band--white credentials" aria-label="Credenciais">
  <ul class="wrap credentials__grid">
    ${credenciais.map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join('\n    ')}
  </ul>
</section>

<section class="section wrap">
  ${head('Indicações', 'Quando procurar uma avaliação neuropsicológica', 'A avaliação é indicada quando há dúvidas sobre o funcionamento cognitivo e seu impacto na rotina.')}
  <ul class="signs">
    ${indicacoes.map(([t, p]) => `<li class="card">${icon('check-22', 22)}<div><h3>${t}</h3><p>${p}</p></div></li>`).join('\n    ')}
  </ul>
  <div class="callout">
    <p>Reconheceu alguma dessas situações? Descreva a queixa e receba orientação sobre os próximos passos.</p>
    ${wa('Enviar mensagem', 'btn--primary', 'chat')}
  </div>
</section>

<section class="band band--white" id="atendimento">
  <div class="section wrap">
    ${head('Atendimento', 'Serviços oferecidos')}
    <ul class="services">
      ${servicos.map(([t, p, items]) => `<li class="service">
        <h3>${t}</h3>
        <p>${p}</p>
        <ul>${items.map((i) => `<li>${icon('check-18', 18)}<span>${i}</span></li>`).join('')}</ul>
      </li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="section wrap" id="como-funciona">
  ${head('Processo', 'Como funciona a avaliação', 'Quatro etapas, explicadas desde o primeiro contato.')}
  <ol class="steps">
    ${etapas.map(([t, p], i) => `<li class="card"><span class="steps__number" aria-hidden="true">${i + 1}</span><div><h3>${t}</h3><p>${p}</p></div></li>`).join('\n    ')}
  </ol>
</section>

<section class="band band--white" id="sobre">
  <div class="about wrap">
    <div class="photo photo--portrait">Retrato</div>
    <div class="about__text">
      <p class="eyebrow">Sobre</p>
      <h2>André Peres Barbieri</h2>
      <p class="lead">Sou psicólogo e neuropsicólogo, com atuação em avaliação neuropsicológica. Leciono em cursos de graduação e pós-graduação em Psicologia, nas áreas de neuropsicologia, psicologia comportamental, processos cognitivos e ética profissional.</p>
      <p class="lead">No consultório, o trabalho é conduzido com instrumentos reconhecidos, critérios técnicos e explicações acessíveis em cada etapa.</p>
      <ul>
        ${['Neuropsicólogo — CRP 06/191487', 'Professor de graduação e pós-graduação em Psicologia', 'Cofundador do Instituto Sinapíticos'].map((i) => `<li>${icon('check-20', 20)}<span>${i}</span></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

<section class="faq wrap" id="duvidas">
  <header class="section-head">
    <p class="eyebrow">Dúvidas</p>
    <h2>Perguntas frequentes</h2>
    <p class="lead">Não encontrou sua dúvida? Envie uma mensagem.</p>
  </header>
  <div class="faq__list">
    ${faq.map(([q, a], i) => `<details class="card" name="faq"${i === 0 ? ' open' : ''}>
      <summary>${q}</summary>
      <p>${a}</p>
    </details>`).join('\n    ')}
  </div>
</section>

<section class="band band--navy" id="agendar">
  <div class="cta wrap">
    <p class="eyebrow">Agendamento</p>
    <h2>Agende sua avaliação</h2>
    <p class="lead">Envie uma mensagem com a sua dúvida ou queixa. Você recebe as informações sobre o processo antes de qualquer compromisso.</p>
    ${wa('Conversar pelo WhatsApp', 'btn--light', 'chat-navy')}
    <p class="cta__notice" role="status" hidden></p>
    <ul class="cta__info">
      <li>${icon('pin', 20)}<span>Santo André, SP · endereço a confirmar</span></li>
      <li>${icon('clock', 20)}<span>Segunda a sexta · horário a confirmar</span></li>
    </ul>
  </div>
</section>
</main>

${footer()}

<div class="sticky-cta" id="sticky-cta" hidden>
  ${wa('Agendar pelo WhatsApp', 'btn--primary', 'chat')}
</div>`;

const privacy = `<header class="topbar">
  <div class="wrap topbar__inner">${logo().replace('#topo', './')}<a class="topbar__link" href="./">Voltar ao site</a></div>
</header>
<main class="legal wrap">
  <h1>Política de Privacidade</h1>
  <p>Versão preliminar, sujeita a revisão. Atualizada em dezembro de 2026.</p>
  <h2>Quem é o responsável</h2>
  <p>André Peres Barbieri, psicólogo, CRP 06/191487, Santo André, SP.</p>
  <h2>O que este site coleta</h2>
  <p>O site não tem formulários nem cadastro e, no momento, não usa ferramentas de medição ou de publicidade. A empresa de hospedagem (Vercel) pode registrar dados técnicos de acesso, como endereço IP e tipo de navegador, para funcionamento e segurança.</p>
  <h2>Cookies e armazenamento local</h2>
  <p>A sua escolha no aviso de cookies fica guardada apenas no armazenamento temporário do navegador e é apagada ao fechar a aba. Se ferramentas de medição ou publicidade forem adotadas, esta política será atualizada e elas só funcionarão com a sua autorização.</p>
  <h2>Contato pelo WhatsApp</h2>
  <p>Ao enviar uma mensagem, a conversa acontece no WhatsApp e segue também a política de privacidade desse serviço. Evite enviar documentos ou detalhes sensíveis no primeiro contato.</p>
  <h2>Seus direitos</h2>
  <p>Pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus dados pelo mesmo canal de contato.</p>
</main>
${footer('./')}`;

writeFileSync(new URL('./index.html', import.meta.url), page({
  title: 'Avaliação neuropsicológica em Santo André | André Peres Barbieri',
  description: 'Avaliação neuropsicológica para adultos e idosos em Santo André, com devolutiva em linguagem clara e laudo. André Peres Barbieri, CRP 06/191487.',
  body: home,
}));
writeFileSync(new URL('./privacidade.html', import.meta.url), page({
  title: 'Política de Privacidade | André Peres Barbieri',
  description: 'Como este site trata dados pessoais e cookies.',
  body: privacy,
}));
