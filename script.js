// --- PARTE 1: VARIÁVEIS DE CHUNK, SALAS, SAVE E LIMITES ---
let VIRUS_POR_CHUNK = 100;
const CHUNKS_POR_SALA = 200;
const CHUNK_DESBLOQUEIO_SALA = 15;
const CICLOS_PARA_PROXIMA_SALA = 15;
const SAVE_KEY = 'virus_desert_2_save_v23';
const TUTORIAL_RESET_KEY = 'virus_desert_2_tutorial_reset';
const NOME_JOGADOR_KEY = 'virus_desert_2_jogador';
const MAX_ROBOS = 3;
const SENHA_ADM = '4534';
const ROBO_INTERVALO_BASE = 2400;
const VELOCIDADE_DIGITACAO_MS = 58;
const META_TUTORIAL_VIRUS = 15;
const CHUNK_DESBLOQUEIO_VERMELHO = 6;
const VIRUS_VERMELHO_INTERVALO_BASE_SEG = 65;
const TAMANHO_VIRUS = 30;
const HITBOX_VIRUS = 22;
const RAIO_HITBOX_VIRUS = HITBOX_VIRUS / 2;

// --- PARTE 2: NOMES DEV E PODERES PERMANENTES (CHUNK 15) ---
const NOMES_DEV_MAP = {
  'caio/dev': '[DEV] Caio',
  'wilds/dev': '[DEV] Wilds',
  '[dev] caio': '[DEV] Caio',
  '[dev] wilds': '[DEV] Wilds'
};

const PODERES_PERMANENTES_C15 = {
  midas: { nome: 'Toque de Midas', desc: 'Vendas e bônus rendem 2.5x mais moedas.' },
  mao: { nome: 'Mão Gigante', desc: 'Cada clique puxa +5 vírus extras.' },
  energia: { nome: 'Energia Infinita', desc: 'Bateria dos robôs não descarrega.' },
  frota: { nome: 'Frota Imediata', desc: 'Garante 3 robôs ativos na arena.' },
  desconto: { nome: 'Meio Preço', desc: 'Custos da loja ficam 40% mais baratos.' },
  venda: { nome: 'Venda Automática', desc: 'Inventário cheio é vendido automaticamente.' },
  turbo: { nome: 'Robôs Turbo', desc: 'Robôs se movem 2x mais rápido.' },
  garfo: { nome: 'Robôs Famintos', desc: 'Robôs coletam +4 vírus por ciclo.' },
  sabio: { nome: 'Sábio', desc: 'Ganho de XP em dobro.' },
  critico: { nome: 'Sorte Grande', desc: '20% de chance de bônus 10x no clique.' },
  juros: { nome: 'Juros Compostos', desc: '+1% das moedas a cada 10s (máx. 500).' },
  atalho: { nome: 'Compressão de Célula', desc: 'Chunks exigem 25% menos vírus.' }
};

// --- PARTE 3: TABELAS DE SALAS, TEMAS E MULTIPLICADORES ---
const NOMES_SALAS = [
  'Sala 01 — Contenção', 'Sala 02 — Quarentena', 'Sala 03 — Triagem',
  'Sala 04 — Incubadora', 'Sala 05 — Laboratório B', 'Sala 06 — Câmara Fria',
  'Sala 07 — Setor Alfa', 'Sala 08 — Reator Bio', 'Sala 09 — Quarentena Zero',
  'Sala 10 — Núcleo'
];

const TEMAS = [
  ['☣', '#8dff75'], ['✱', '#38bdf8'], ['✚', '#38bdf8'], ['❋', '#f472b6'], ['⚗', '#c084fc'],
  ['❄', '#a5f3fc'], ['✦', '#fb923c'], ['☢', '#d9f99d'], ['☠', '#e2e8f0'], ['⚛', '#f87171']
];

const MULT_POR_SALA = [
  1.0, 1.35, 1.85, 2.5, 3.4, 4.6, 6.2, 8.3, 11.0, 14.5
];

// --- PARTE 4: TABELAS DE OBRAS, ROBÔS, MOCHILA E LOJA ---
const OBRAS = [
  ['lab', 'Laboratório Caseiro', 15, 0.1],
  ['farmacia', 'Farmácia', 100, 1],
  ['clinica', 'Clínica', 400, 3],
  ['ambulancia', 'Base de Ambulâncias', 1300, 5],
  ['hospital', 'Hospital', 5000, 10],
  ['banco', 'Banco de Sangue', 14000, 20],
  ['estufa', 'Estufa Medicinal', 31500, 35],
  ['fabrica', 'Fábrica de Vacinas', 72000, 60],
  ['centro', 'Centro de Dados', 150000, 100],
  ['genetica', 'Lab de Genética', 323000, 170],
  ['instituto', 'Instituto de Pesquisa', 672000, 280],
  ['reator', 'Reator Biológico', 1350000, 450],
  ['nano', 'Usina de Nanorrobôs', 2590000, 700],
  ['satelite', 'Satélite Sanitário', 4950000, 1100],
  ['cura', 'Centro da Cura Mundial', 9720000, 1800]
];

const ROBO_CONFIG = {
  base: { custoBase: 5000, mult: 2.9, chunkDesbloqueio: 2 },
  velocidade: { custoBase: 640, mult: 2.15 },
  carga: { custoBase: 720, mult: 2.25 },
  descarga: { custoBase: 780, mult: 2.3 },
  eficiencia: { custoBase: 920, mult: 2.35 }
};

const PRECOS_ROBO = [5000, 10000, 15000];
const CAP_MOCHILA = [25, 50, 75, 110, 150, 195, 245, 300, 360, 430, 500];
const PRECOS_MOCHILA = [80, 200, 450, 900, 1600, 2700, 4300, 6500, 9500, 14000];

const ITENS_LOJA = [
  {
    id: 'mochila', aba: 'aba-melhorias', nome: 'Mochila Reforçada',
    desc: 'Aumenta a capacidade do inventário.',
    custoBase: 80, mult: 1, chunkDesbloqueio: 0, acao: () => {
      estado.capacidadeInventario = CAP_MOCHILA[Math.min(10, getNivel('mochila'))];
    }
  },
  {
    id: 'centrifuga', aba: 'aba-melhorias', nome: 'Centrífuga de Lucro',
    desc: 'Vendas rendem +10% por nível (máx. 10 níveis).',
    custoBase: 150, mult: 1.6, chunkDesbloqueio: 2, acao: () => {}
  },
  {
    id: 'bonus_chunk', aba: 'aba-melhorias', nome: 'Bônus de Chunk',
    desc: 'Ganhe moedas extras a cada chunk concluído.',
    custoBase: 360, mult: 2, chunkDesbloqueio: 2, acao: () => {}
  },
  {
    id: 'desconto', aba: 'aba-melhorias', nome: 'Desconto de Fornecedor',
    desc: 'Tudo na loja fica 5% mais barato por nível (máx. 5).',
    custoBase: 600, mult: 2.4, chunkDesbloqueio: 6, acao: () => {}
  },
  {
    id: 'intervalo_vermelho', aba: 'aba-melhorias', nome: 'Isca Vermelha',
    desc: 'O vírus vermelho aparece 20s mais cedo.',
    custoBase: 500, mult: 1.8, chunkDesbloqueio: 0, acao: () => {
      segVermelho = 0;
    }
  }
];

// --- PARTE 5: ROTEIRO DO TUTORIAL ---
const TUTORIAL_PASSOS = [
  { tipo: 'info', texto: 'Oi! Que bom ter você aqui. Seu objetivo é limpar a quarentena, célula por célula. Clique neste balão para continuar.' },
  { tipo: 'info', texto: 'A área grande é a arena. A barra acima dela mostra quanto falta para concluir a célula. Clique aqui.' },
  { tipo: 'coletar_15', meta: 30, texto: 'Sua vez, sem pressa: clique em 30 vírus.' },
  { tipo: 'venda', texto: 'Muito bem! Eles foram para o inventário. Clique na Lixeira para trocar por moedas.' },
  { tipo: 'compra', texto: 'Agora use as moedas: na loja, compre a Mochila Reforçada para carregar mais vírus.' },
  { tipo: 'fim', texto: 'Pronto! As novidades aparecem aos poucos e eu explico cada uma. Divirta-se!' }
];

// --- PARTE 6: ESTADO PADRÃO E INSTÂNCIA ATUAL ---
const estadoPadrao = () => ({
  moedas: 0, inventario: 0, capacidadeInventario: 25,
  multiplicadorVenda: 1, bonusMoedaVenda: 0,
  coletaPorClique: 1, autoCliquePorSegundo: 0,
  roboIntervaloMs: ROBO_INTERVALO_BASE,
  roboVelocidadeNivel: 0, roboCargaNivel: 0, roboDescargaNivel: 0, roboEficienciaNivel: 0,
  roboBaterias: [100, 100, 100],
  pulsoNivel: 0, sondaNivel: 0, virusVermelhoNivel: 0,
  drenoLentoNivel: 0, drenoLentoTick: 0,
  recicladorNivel: 0, recicladorPorCiclo: 1, recicladorDuracao: 8, recicladorRestante: 0,
  tempestadeAte: 0, sobrecargaAte: 0, hiperColetaAte: 0, furiaAte: 0,
  salaAtual: 0, chunkAtual: 0, eliminadosChunk: 0,
  progressoSalas: [],
  marcosChunksRecompensados: [],
  marcosRecompensados: [],
  renascimentos: 0,
  multRenascimento: 1.0,
  poderesPermanentes: [],
  escolhaChunk15Feita: false,
  nivelJogador: 1,
  xpJogador: 0,
  totalCliques: 0,
  totalVendas: 0,
  totalVariaveis: 0,
  conquistasFeitas: [],
  volume: 70, mutado: false, musicaAtiva: true,
  tutorialConcluido: false, ultimoAcesso: 0,
    upgrades: { cursor: 0, obras: {}, vistos: [] },
  niveis: {},
  speed: {}
});

const estado = estadoPadrao();

// --- PARTE 7: REFERÊNCIAS DO DOM (HUD, MODAIS, ABAS) ---
const el = {
  avisoArmazenamento: document.getElementById('aviso-armazenamento'),
  statusBuffs: document.getElementById('status-buffs'),
  arenaVirus: document.getElementById('arena-virus'),
  camadaEfeitos: document.getElementById('camada-efeitos'),
  tituloSala: document.getElementById('titulo-sala'),
  btnAbrirEstatisticas: document.getElementById('btn-abrir-estatisticas'),
  btnFecharEstatisticas: document.getElementById('btn-fechar-estatisticas'),
  modalEstatisticas: document.getElementById('modal-estatisticas-progresso'),
  btnAbrirSom: document.getElementById('btn-abrir-som'),
  btnFecharSom: document.getElementById('btn-fechar-som'),
  modalSom: document.getElementById('modal-som'),
  btnToggleMusica: document.getElementById('btn-toggle-musica'),
  btnLixeira: document.getElementById('btn-lixeira'),
  btnReiniciar: document.getElementById('btn-reiniciar'),
  btnMutar: document.getElementById('btn-mutar'),
  controleVolume: document.getElementById('controle-volume'),
  seletorSala: document.getElementById('seletor-sala'),
  barraGlobalFill: document.getElementById('barra-global-fill'),
  textoGlobalPct: document.getElementById('texto-global-pct'),
  barraChunkFill: document.getElementById('barra-chunk-fill'),
  barraInventarioFill: document.getElementById('barra-inventario-fill'),
  textoInventario: document.getElementById('texto-inventario'),
  textoBonusVenda: document.getElementById('texto-bonus-venda'),
  textoRestanteChunk: document.getElementById('texto-restante-chunk'),
  hudMoedas: document.getElementById('hud-moedas'),
  abasBtns: document.querySelectorAll('.aba-btn'),
  abasPaineis: document.querySelectorAll('.aba-painel')
};

// --- PARTE 8: VARIÁVEIS DE RUNTIME, FILAS E TUTORIAL ---
let camadaFerramentas = null;
let baseCarregamentoEl = null;
let virusVermelhoAtivoEl = null;
let virusVermelhoTimer = null;
let virusVermelhoIntervalo = null;
let spritesAtivos = [];
let virusAtivos = [];
let virusCaminhantes = [];
const virusPorElemento = new WeakMap();
let arenaTamanho = { width: 400, height: 340 };
let assinaturaLojaCache = '';
let assinaturaBuffsCache = '';
let assinaturaSalasCache = '';
let ultimoRenderLojaMs = 0;
let ultimoAlvoRoboMs = 0;
let hudSujo = false;
let audioCtx = null;
let musicaTimer = null;
let passoMusica = 0;
let admDesbloqueado = false;
let jogoIniciado = false;
let cutsceneAscensaoAtiva = false;
let seletorSalasExposto = null;
let btnAbrirSalas = null;
let menuSalasAberto = false;
let containerSalasMapa = null;
let modalPoderChunk15Aberto = false;
let sobraObras = 0;
let segVermelho = 0;
let explicandoVermelho = false;
let tempoJogadoMs = 0;
let ultimoTickTempo = Date.now();
let saiuEmMs = 0;
const CHAVE_TEMPO = `${SAVE_KEY}_tempo_jogado_ms`;
const CHAVE_TIMER = `${SAVE_KEY}_timer_v1`;
const CHAVE_COFRE = 'virus_desert_2_senha';

const filaToastConquistas = [];
let toastAtivo = false;
let toastTimer = null;
let toastSaidaTimer = null;

const filaNovidades = [];
let balaoNovidadeEl = null;

let tutorialAtivo = false;
let tutorialIndice = 0;
let tutorialColetados = 0;
let digitacaoTimer = null;
let tutorialFimTimer = null;

const tutorialBackdrop = document.getElementById('tutorial-backdrop');
const tutorialBalaoWrap = document.getElementById('tutorial-balao-wrap');
const tutorialTextoEl = document.getElementById('tutorial-texto');
const tutorialContadorEl = document.getElementById('tutorial-contador');
const btnPularTutorial = document.getElementById('btn-pular-tutorial');

// --- PARTE 9: HELPERS DE DOM, NÚMEROS E PERFIL DEV ---
function criarElemento(tag, classes = [], texto = '') {
  const node = document.createElement(tag);
  if (classes.length) node.classList.add(...classes);
  if (texto !== '') node.textContent = texto;
  return node;
}

function numeroSeguro(valor, fallback = 0, min = -Infinity, max = Infinity) {
  const n = Number(valor);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function aplicarCorCusto(node, ok) {
  if (!node) return;
  node.classList.toggle('custo-ok', ok);
  node.classList.toggle('custo-erro', !ok);
  node.style.setProperty('color', ok ? 'var(--ok, #22c55e)' : 'var(--perigo, #ef4444)', 'important');
}

function normalizarChaveNome(nome) {
  return String(nome || '').trim().toLowerCase();
}

function obterNomeJogador() {
  try { return (localStorage.getItem(NOME_JOGADOR_KEY) || '').trim(); } catch (_) { return ''; }
}

function salvarNomeJogador(nome) {
  try { localStorage.setItem(NOME_JOGADOR_KEY, nome); } catch (_) {}
}

function ehNomeDev(nome = obterNomeJogador()) {
  return Boolean(NOMES_DEV_MAP[normalizarChaveNome(nome)]);
}

function obterNomeExibicao(nome = obterNomeJogador()) {
  return NOMES_DEV_MAP[normalizarChaveNome(nome)] || nome || 'Jogador';
}

function aplicarStatusDevPorNome(nome = obterNomeJogador()) {
  if (ehNomeDev(nome)) admDesbloqueado = true;
}

function temPoderPermanente(id) {
  return Array.isArray(estado.poderesPermanentes) && estado.poderesPermanentes.includes(id);
}

function getNivel(id) {
  return Math.max(0, Math.floor(numeroSeguro(estado.niveis?.[id], 0)));
}

function inventarioEstaCheio() {
  const cap = Math.max(1, numeroSeguro(estado.capacidadeInventario, 25, 1));
  return numeroSeguro(estado.inventario, 0, 0) >= cap;
}

// --- PARTE 10: PROGRESSÃO DE SALAS, CHUNKS E DESBLOQUEIOS ---
function criarProgressoSalaPadrao() {
  return { chunkAtual: 0, eliminadosChunk: 0, ciclosConcluidos: 0 };
}

function garantirProgressoSalas() {
  if (!Array.isArray(estado.progressoSalas)) estado.progressoSalas = [];
  for (let i = 0; i < NOMES_SALAS.length; i++) {
    const atual = estado.progressoSalas[i];
    if (!atual || typeof atual !== 'object') {
      estado.progressoSalas[i] = criarProgressoSalaPadrao();
    } else {
      atual.chunkAtual = numeroSeguro(atual.chunkAtual, 0, 0, CHUNKS_POR_SALA - 1);
      atual.eliminadosChunk = numeroSeguro(atual.eliminadosChunk, 0, 0);
      atual.ciclosConcluidos = numeroSeguro(atual.ciclosConcluidos, 0, 0);
    }
  }
}

function maiorChunkAlcanco() {
  garantirProgressoSalas();
  return Math.max(
    numeroSeguro(estado.chunkAtual, 0, 0),
    ...estado.progressoSalas.map((s) => numeroSeguro(s.chunkAtual, 0, 0))
  );
}

function chunkDesbloqueada(chunkReq = 0) {
  const req = numeroSeguro(chunkReq, 0, 0);
  if (req <= 0) return true;
  return maiorChunkAlcanco() >= req;
}

function salaDesbloqueada(indiceSala) {
  if (indiceSala <= 0) return true;
  garantirProgressoSalas();
  const anterior = estado.progressoSalas[indiceSala - 1];
  return (anterior?.ciclosConcluidos || 0) >= 1 || (anterior?.chunkAtual || 0) + 1 >= CHUNK_DESBLOQUEIO_SALA;
}

function multiplicadorSalaAtual() {
  return MULT_POR_SALA[estado.salaAtual] || 1.0;
}

function virusDoChunk() {
  const base = Math.min(500, 100 * (estado.chunkAtual + 1));
  return temPoderPermanente('atalho') ? Math.max(25, Math.ceil(base * 0.75)) : base;
}

function sincronizarSalaComEstado() {
  garantirProgressoSalas();
  const slot = estado.progressoSalas[estado.salaAtual];
  estado.chunkAtual = slot.chunkAtual;
  VIRUS_POR_CHUNK = virusDoChunk();
  estado.eliminadosChunk = Math.max(0, Math.min(slot.eliminadosChunk, Math.max(0, VIRUS_POR_CHUNK - 1)));
  slot.eliminadosChunk = estado.eliminadosChunk;
}

function salvarSalaAtualNoSlot() {
  garantirProgressoSalas();
  const slot = estado.progressoSalas[estado.salaAtual];
  slot.chunkAtual = estado.chunkAtual;
  slot.eliminadosChunk = estado.eliminadosChunk;
}

function progressoGlobalPct() {
  const c = estado.chunkAtual;
  const feitos = (c <= 5 ? 50 * c * (c + 1) : 1500 + 500 * (c - 5)) + estado.eliminadosChunk;
  return Math.min(100, Math.round((feitos / 99000) * 100));
}

// --- PARTE 11: CÁLCULOS DE CUSTO, XP, MULTIPLICADORES E ECONOMIA ---
function calcularMultRenascimentoPotencial() {
  const atual = Math.max(1.0, numeroSeguro(estado.multRenascimento, 1.0, 1.0));
  const blocos2Pct = Math.floor(progressoGlobalPct() / 2);
  const bonusMoedas = Math.log10(Math.max(1, estado.moedas + 1)) * 0.15;
  const bonusCliques = Math.floor((estado.totalCliques || 0) / 150) * 0.05;
  const alvoRun = 1.0 + blocos2Pct * 0.1 + bonusMoedas + bonusCliques;
  const ganhoCiclo = Math.max(0.2, (alvoRun - 1.0) * 0.65);
  return Number((atual + ganhoCiclo).toFixed(2));
}

function obterProximoMultRenascimento() {
  const atual = Math.max(1.0, numeroSeguro(estado.multRenascimento, 1.0, 1.0));
  return Number(Math.max(atual + 0.2, calcularMultRenascimentoPotencial()).toFixed(2));
}

function custoRenascimento() {
  const ciclos = Math.max(0, numeroSeguro(estado.renascimentos, 0, 0));
  return 10000 * Math.pow(10, ciclos);
}

function getCustoConfig(cfg, nivel) {
  if (cfg === ROBO_CONFIG.base) {
    return PRECOS_ROBO[Math.min(nivel, PRECOS_ROBO.length - 1)];
  }
  if (cfg?.id === 'mochila') {
    return PRECOS_MOCHILA[Math.min(nivel, PRECOS_MOCHILA.length - 1)];
  }
  const multEfetivo = Math.abs((cfg?.mult || 0) - 1.1501) < 0.01 ? 1.2 : (cfg?.mult || 1);
  const baseEfetiva = Math.abs((cfg?.mult || 0) - 1.1501) < 0.01 ? (cfg.custoBase * 3) : (cfg?.custoBase || 0);
  const raw = Math.floor(baseEfetiva * Math.pow(multEfetivo, nivel));
  const desconto = 1 - 0.05 * Math.min(5, getNivel('desconto'));
  const meioPreco = temPoderPermanente('desconto') ? 0.6 : 1;
  return Math.max(1, Math.floor(raw * desconto * meioPreco));
}

function getCustoItem(item) {
  return getCustoConfig(item, getNivel(item.id));
}

function furiaAtiva() { return Date.now() < estado.furiaAte; }
function sobrecargaAtiva() { return Date.now() < estado.sobrecargaAte; }
function hiperColetaAtiva() { return Date.now() < estado.hiperColetaAte; }
function tempestadeAtiva() { return Date.now() < estado.tempestadeAte; }

function xpParaProximoNivel(nivel = estado.nivelJogador) {
  return 160 + Math.max(0, nivel - 1) * 140;
}

function bonusMultiplicadorNivel() {
  return Math.max(0, (estado.nivelJogador - 1) * 0.25);
}

function ganharXp(qtd) {
  if (!qtd || qtd <= 0) return;
  const fator = temPoderPermanente('sabio') ? 2 : 1;
  estado.xpJogador += qtd * fator;
  let subiu = false;
  let passos = 0;
  while (estado.xpJogador >= xpParaProximoNivel() && passos < 2) {
    estado.xpJogador -= xpParaProximoNivel();
    estado.nivelJogador += 1;
    const premio = Math.max(40, estado.nivelJogador * 80);
    estado.moedas += premio;
    subiu = true;
    passos += 1;
  }
  if (subiu) {
    tocarEfeito('poder');
    mostrarNumeroSubindo(Math.round((arenaTamanho.width || 600) * 0.5), Math.round((arenaTamanho.height || 360) * 0.35), `NV.${estado.nivelJogador}`);
  }
  atualizarBannerJogador();
}

function multiplicadorEfetivo() {
  const centrifugaBonus = 1 + 0.1 * Math.min(10, getNivel('centrifuga'));
  const base = (estado.multiplicadorVenda + bonusMultiplicadorNivel()) *
    centrifugaBonus * (estado.multRenascimento || 1.0) * multiplicadorSalaAtual();
  const midas = temPoderPermanente('midas') ? 2.5 : 1;
  return (furiaAtiva() ? base * 1.4 : base) * midas;
}

function coletaEfetiva() {
  const base = hiperColetaAtiva() ? estado.coletaPorClique + 1 : estado.coletaPorClique;
  const mao = temPoderPermanente('mao') ? 5 : 0;
  return (furiaAtiva() ? Math.max(1, Math.floor(base * 1.25)) : base) + mao;
}

function ganhoPorVirusAtual() {
  return Math.max(1, Math.floor(coletaEfetiva() * multiplicadorEfetivo())) + estado.bonusMoedaVenda;
}

function velocidadeRoboEfetiva() {
  const base = (60 + estado.roboVelocidadeNivel * 12) * (sobrecargaAtiva() ? 1.25 : 1);
  return temPoderPermanente('turbo') ? base * 2 : base;
}

function taxaDescargaPorSeg() {
  if (temPoderPermanente('energia')) return 0;
  return Math.max(1.5, 4 - estado.roboDescargaNivel * 0.4);
}

function taxaCargaPorSeg() {
  return 8 + estado.roboCargaNivel * 3;
}

function eficienciaRoboLote() {
  return 1 + estado.roboEficienciaNivel + (temPoderPermanente('garfo') ? 4 : 0);
}

function intervaloRoboEfetivo() {
  const base = Math.max(950, ROBO_INTERVALO_BASE - estado.roboEficienciaNivel * 140);
  return sobrecargaAtiva() ? Math.max(550, Math.floor(base * 0.72)) : base;
}

function rendaObrasPorSeg() {
  const total = OBRAS.reduce((s, [id, , , r]) => s + getNivel(`obra_${id}`) * r, 0);
  return Math.round(total * (estado.multRenascimento || 1) * (temPoderPermanente('midas') ? 2.5 : 1) * 10) / 10;
}

function venderDireto(quantidadeVirus) {
  if (quantidadeVirus <= 0) return;
  estado.moedas += Math.max(1, Math.floor(quantidadeVirus * multiplicadorEfetivo())) + estado.bonusMoedaVenda;
}

// --- PARTE 12: SISTEMA DE ÁUDIO E MÚSICA ---
const SONS = {
  clique: ['triangle', 520, 980, 0.07, 1],
  compra: ['sine', 440, 660, 0.18, 1],
  poder: ['sine', 520, 880, 0.18, 1],
  venda: ['square', 300, 750, 0.15, 0.65],
  chunk: ['sawtooth', 260, 880, 0.28, 0.7]
};

function garantirAudio() {
  if (estado.mutado || estado.volume <= 0) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function gainAtual(fator = 1) {
  return estado.mutado ? 0 : Math.max(0, (estado.volume / 100) * fator);
}

function tocarEfeito(tipo) {
  avancarTutorial(tipo);
  const vol = gainAtual(0.22);
  if (vol <= 0 || !SONS[tipo]) return;
  const ctx = garantirAudio();
  if (!ctx) return;
  const [onda, de, ate, dur, fator] = SONS[tipo];
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const agora = ctx.currentTime;
  osc.type = onda;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.setValueAtTime(de, agora);
  osc.frequency.exponentialRampToValueAtTime(ate, agora + dur * 0.8);
  gain.gain.setValueAtTime(vol * fator, agora);
  gain.gain.exponentialRampToValueAtTime(0.001, agora + dur);
  osc.start(agora);
  osc.stop(agora + dur + 0.01);
}

function iniciarMusica() {
  if (musicaTimer) return;
  const acordes = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]];
  const melodia = [523.3, 587.3, 659.3, 784, 880];
  const tocar = (freq, dur, vol) => {
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.001, gainAtual(vol)), t + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur);
  };
  musicaTimer = setInterval(() => {
    if (!estado.musicaAtiva || estado.mutado || estado.volume <= 0 || audioCtx?.state !== 'running') return;
    if (passoMusica % 8 === 0) acordes[(passoMusica / 8) % 4].forEach((f) => tocar(f, 4, 0.05));
    if (Math.random() < 0.3) tocar(melodia[Math.floor(Math.random() * melodia.length)], 1.2, 0.04);
    passoMusica++;
  }, 500);
}

// --- PARTE 13: SAVE, LOAD, SANITIZAÇÃO, OFFLINE E SPEEDRUN ---
function lerTimerPersistido() {
  try {
    const bruto = localStorage.getItem(CHAVE_TIMER);
    if (!bruto) return null;
    const d = JSON.parse(bruto);
    return d && typeof d === 'object' ? d : null;
  } catch (_) { return null; }
}

function salvarTimerPersistido(s) {
  try {
    localStorage.setItem(CHAVE_TIMER, JSON.stringify({
      inicio: Number.isFinite(Number(s?.inicio)) ? Number(s.inicio) : null,
      fim: Number.isFinite(Number(s?.fim)) ? Number(s.fim) : null,
      zerou: Boolean(s?.zerou),
      modo: Boolean(s?.modo),
      recorde: Number.isFinite(Number(s?.recorde)) ? Number(s.recorde) : null
    }));
  } catch (_) {}
}

function resetarTimerPersistido() {
  estado.speed = {};
  try { localStorage.removeItem(CHAVE_TIMER); } catch (_) {}
}

function sanitizarEstadoCarregado() {
  const padrao = estadoPadrao();
  estado.moedas = numeroSeguro(estado.moedas, 0, 0);
  estado.inventario = numeroSeguro(estado.inventario, 0, 0);
  estado.capacidadeInventario = numeroSeguro(estado.capacidadeInventario, padrao.capacidadeInventario, 1);
  estado.multiplicadorVenda = numeroSeguro(estado.multiplicadorVenda, 1, 1);
  estado.bonusMoedaVenda = numeroSeguro(estado.bonusMoedaVenda, 0, 0);
  estado.coletaPorClique = numeroSeguro(estado.coletaPorClique, 1, 1);
  estado.renascimentos = numeroSeguro(estado.renascimentos, 0, 0);
  estado.multRenascimento = numeroSeguro(estado.multRenascimento, 1, 1);
  estado.nivelJogador = numeroSeguro(estado.nivelJogador, 1, 1);
  estado.xpJogador = numeroSeguro(estado.xpJogador, 0, 0);
  estado.totalCliques = numeroSeguro(estado.totalCliques, 0, 0);
  estado.totalVendas = numeroSeguro(estado.totalVendas, 0, 0);
  estado.totalVariaveis = numeroSeguro(estado.totalVariaveis, 0, 0);
  estado.volume = numeroSeguro(estado.volume, 70, 0, 100);
  estado.ultimoAcesso = numeroSeguro(estado.ultimoAcesso, 0, 0);
  if (!estado.niveis || typeof estado.niveis !== 'object') estado.niveis = {};
  if (!Array.isArray(estado.poderesPermanentes)) estado.poderesPermanentes = [];
  if (!Array.isArray(estado.marcosRecompensados)) estado.marcosRecompensados = [];
  if (!Array.isArray(estado.marcosChunksRecompensados)) estado.marcosChunksRecompensados = [];
  if (!Array.isArray(estado.conquistasFeitas)) estado.conquistasFeitas = [];
  estado.niveis.robo = Math.min(MAX_ROBOS, numeroSeguro(estado.niveis.robo ?? estado.niveis.drone, 0, 0));
  estado.salaAtual = numeroSeguro(estado.salaAtual, 0, 0, NOMES_SALAS.length - 1);
    if (!estado.upgrades || typeof estado.upgrades !== 'object') estado.upgrades = {};
  estado.upgrades.cursor = numeroSeguro(estado.upgrades.cursor, 0, 0, 4);
  if (!estado.upgrades.obras || typeof estado.upgrades.obras !== 'object') estado.upgrades.obras = {};
  if (!Array.isArray(estado.upgrades.vistos)) estado.upgrades.vistos = [];
}

function carregarJogo() {
  try {
    const bruto = localStorage.getItem(SAVE_KEY);
    if (bruto) Object.assign(estado, estadoPadrao(), JSON.parse(bruto));
  } catch (_) {}
  sanitizarEstadoCarregado();
  const timerPers = lerTimerPersistido();
  estado.speed = { ...(estado.speed || {}), ...(timerPers || {}) };
  try { tempoJogadoMs = numeroSeguro(localStorage.getItem(CHAVE_TEMPO), 0, 0); } catch (_) {}
  sincronizarBateriasEstado();
  garantirProgressoSalas();
  sincronizarSalaComEstado();
}

function salvarJogoSeguro() {
  try {
    salvarSalaAtualNoSlot();
    const copia = { ...estado, ultimoAcesso: Date.now() };
    ['furiaAte', 'sobrecargaAte', 'hiperColetaAte', 'tempestadeAte'].forEach((k) => {
      copia[k] = Math.max(0, numeroSeguro(estado[k], 0) - Date.now());
    });
    localStorage.setItem(SAVE_KEY, JSON.stringify(copia));
    salvarTimerPersistido(estado.speed);
    localStorage.setItem(CHAVE_TEMPO, String(Math.floor(tempoJogadoMs)));
  } catch (_) {}
}

function aplicarGanhosOffline() {
  if (!estado.ultimoAcesso) return;
  const segundos = Math.min(7200, (Date.now() - estado.ultimoAcesso) / 1000);
  if (segundos < 60) return;
  const ganho = Math.floor(segundos * rendaObrasPorSeg() * 0.5);
  if (ganho <= 0) return;
  estado.moedas += ganho;
  const sub = document.querySelector('.tela-inicial-sub');
  if (sub) sub.textContent = `Enquanto você esteve fora, suas construções renderam ${ganho} moedas!`;
}

function avisoOffline(total) {
  const a = criarElemento('div', [], `Enquanto você esteve fora, ganhou ${total} moedas!`);
  a.style.cssText = 'position:fixed;left:50%;bottom:100px;transform:translateX(-50%);z-index:99998;background:#065f46;color:#ecfdf5;padding:12px 18px;border-radius:12px;width:max-content;max-width:92vw;';
  document.body.appendChild(a);
  setTimeout(() => a.remove(), 6000);
}

// --- PARTE 14: CONQUISTAS E FILA DE TOASTS ---
function criarListaConquistas() {
  const maiorChunk = () => 1 + maiorChunkAlcanco();
  const salas = () => NOMES_SALAS.filter((_, i) => salaDesbloqueada(i)).length;
  const totalObras = () => OBRAS.reduce((s, [id]) => s + getNivel(`obra_${id}`), 0);
  const minutos = () => Math.floor(tempoJogadoMs / 60000);
  const c = (id, nome, desc, premio, meta, valor) => ({
    id, nome, desc, premioMoedas: premio, premioXp: 20 + Math.round(premio / 10),
    meta, valor, checar: () => valor() >= meta
  });

  return [
    c('n_clique', 'Primeiro contato', 'Dê um clique.', 10, 1, () => estado.totalCliques),
    c('n_cliques', 'Dedo treinado', 'Dê 1.000 cliques.', 300, 1000, () => estado.totalCliques),
    c('n_cliques2', 'Dedo de aço', 'Dê 10.000 cliques.', 1500, 10000, () => estado.totalCliques),
    c('n_venda', 'Primeira venda', 'Use a lixeira.', 20, 1, () => estado.totalVendas),
    c('n_vendas', 'Comerciante', 'Venda 200 vezes.', 600, 200, () => estado.totalVendas),
    c('n_cheio', 'Carga máxima', 'Venda com o inventário cheio.', 60, 1, () => getNivel('cheias')),
    c('n_cheias', 'Paciência compensa', 'Venda cheio 25 vezes.', 400, 25, () => getNivel('cheias')),
    c('n_mochila', 'Mochileiro', 'Capacidade 200.', 250, 200, () => estado.capacidadeInventario),
    c('n_mochila2', 'Armazém ambulante', 'Capacidade 500.', 900, 500, () => estado.capacidadeInventario),
    c('n_robo', 'Companheiro', 'Tenha um robô.', 150, 1, () => getNivel('robo')),
    c('n_frota', 'Equipe completa', 'Tenha 3 robôs.', 800, 3, () => getNivel('robo')),
    c('n_poder', 'Primeira obra', 'Faça uma construção.', 100, 1, totalObras),
    c('n_poderes', 'Metrópole', 'Tenha 30 construções.', 600, 30, totalObras),
    c('n_raro', 'Caçador', 'Colete um especial.', 80, 1, () => estado.totalVariaveis),
    c('n_raros', 'Colecionador', 'Colete 100 especiais.', 700, 100, () => estado.totalVariaveis),
    c('n_raros2', 'Museu viral', 'Colete 500 especiais.', 2000, 500, () => estado.totalVariaveis),
    c('n_c5', 'Aquecendo', 'Chegue ao chunk 5.', 150, 5, maiorChunk),
    c('n_c20', 'Veterano', 'Chegue ao chunk 20.', 800, 20, maiorChunk),
    c('n_c50', 'Incansável', 'Chegue ao chunk 50.', 2000, 50, maiorChunk),
    c('n_c100', 'Lenda', 'Chegue ao chunk 100.', 5000, 100, maiorChunk),
    c('n_sala', 'Explorador', 'Libere a Sala 2.', 500, 2, salas),
    c('n_salas', 'Cartógrafo', 'Libere 5 salas.', 2500, 5, salas),
    c('n_asc', 'Renascido', 'Ascenda uma vez.', 1500, 1, () => estado.renascimentos),
    c('n_asc3', 'Fênix', 'Ascenda 3 vezes.', 4000, 3, () => estado.renascimentos),
    c('n_nivel', 'Especialista', 'Chegue ao nível 10.', 1000, 10, () => estado.nivelJogador),
    c('n_brincalhao', 'Eles estão vivos!', 'Pegue um vírus se mexendo.', 250, 1, () => getNivel('brincalhao')),
    c('t_5m', 'Aquecimento', 'Jogue 5 minutos no total.', 120, 5, minutos),
    c('t_15m', 'Foco Total', 'Jogue 15 minutos no total.', 350, 15, minutos),
    c('t_30m', 'Meia Hora', 'Jogue 30 minutos no total.', 750, 30, minutos),
    c('t_60m', 'Plantão de 1h', 'Jogue 1 hora no total.', 1800, 60, minutos)
  ];
}

const CONQUISTAS = criarListaConquistas();

function garantirToastConquista() {
  let toast = document.getElementById('toast-conquista');
  if (toast) return toast;
  toast = criarElemento('div', ['toast-conquista']);
  toast.id = 'toast-conquista';
  toast.append(
    criarElemento('span', ['toast-conquista-tag'], 'CONQUISTA CONCLUÍDA'),
    criarElemento('strong', ['toast-conquista-nome']),
    criarElemento('small', ['toast-conquista-premio'])
  );
  document.body.appendChild(toast);
  return toast;
}

function processarFilaToastConquistas() {
  if (toastAtivo || !filaToastConquistas.length) return;
  const item = filaToastConquistas.shift();
  const toast = garantirToastConquista();
  clearTimeout(toastTimer);
  clearTimeout(toastSaidaTimer);
  toastAtivo = true;
  toast.querySelector('.toast-conquista-nome').textContent = item.nome;
  toast.querySelector('.toast-conquista-premio').textContent = `+${item.premioMoedas} moedas · +${item.premioXp} XP`;
  toast.classList.remove('saindo');
  void toast.offsetWidth;
  toast.classList.add('visivel');
  toastTimer = setTimeout(() => {
    toast.classList.remove('visivel');
    toast.classList.add('saindo');
    toastSaidaTimer = setTimeout(() => {
      toast.classList.remove('saindo');
      toastAtivo = false;
      processarFilaToastConquistas();
    }, 460);
  }, 3400);
}

function checarConquistas() {
  if (!Array.isArray(estado.conquistasFeitas)) estado.conquistasFeitas = [];
  let novas = 0;
  for (let i = 0; i < CONQUISTAS.length; i++) {
    const c = CONQUISTAS[i];
    if (estado.conquistasFeitas.includes(c.id) || !c.checar()) continue;
    estado.conquistasFeitas.push(c.id);
    estado.moedas += c.premioMoedas;
    ganharXp(c.premioXp);
    filaToastConquistas.push(c);
    processarFilaToastConquistas();
    novas += 1;
  }
  if (novas > 0) salvarJogoSeguro();
}

// --- PARTE 15: CONTROLE GENÉRICO DE MODAIS ---
function abrirModal(modal) {
  if (!modal) return;
  modal.classList.remove('oculto', 'hidden', 'fechado');
  modal.style.setProperty('display', 'flex', 'important');
  modal.style.setProperty('opacity', '1', 'important');
  modal.style.setProperty('visibility', 'visible', 'important');
  modal.style.setProperty('pointer-events', 'auto', 'important');
  modal.style.setProperty('z-index', '2147483647', 'important');
  modal.setAttribute('aria-hidden', 'false');
}

function fecharModal(modal) {
  if (!modal) return;
  modal.classList.add('oculto');
  modal.style.removeProperty('display');
  modal.style.removeProperty('opacity');
  modal.style.removeProperty('visibility');
  modal.style.removeProperty('pointer-events');
  modal.style.removeProperty('z-index');
  modal.setAttribute('aria-hidden', 'true');
}

// --- PARTE 16: BANNER, PERFIL E MODAL DE NOME ---
function atualizarBannerJogador() {
  const banner = document.getElementById('banner-jogador');
  if (!banner) return;
  const telaInicialVisivel = !document.getElementById('tela-inicial')?.classList.contains('oculta');
  if (!jogoIniciado || telaInicialVisivel) {
    banner.classList.add('oculto');
    btnAbrirSalas?.classList.add('oculto');
    seletorSalasExposto?.classList.add('oculto');
    menuSalasAberto = false;
    return;
  }
  const nomeBruto = obterNomeJogador() || 'Jogador';
  const req = xpParaProximoNivel();
  const pct = Math.min(100, Math.round((estado.xpJogador / req) * 100));
  banner.classList.remove('oculto');
  const elNome = document.getElementById('banner-jogador-nome');
  const elNivel = document.getElementById('banner-jogador-nivel');
  const elFill = document.getElementById('banner-xp-fill');
  const elTxt = document.getElementById('banner-xp-texto');
  if (elNome) {
    elNome.textContent = obterNomeExibicao(nomeBruto);
    elNome.classList.toggle('nome-dev', ehNomeDev(nomeBruto));
  }
  if (elNivel) elNivel.textContent = `Nv.${estado.nivelJogador}`;
  if (elFill) elFill.style.width = `${pct}%`;
  if (elTxt) elTxt.textContent = `${estado.xpJogador}/${req} XP · ${multiplicadorEfetivo().toFixed(2)}x`;
}

function renderizarPerfil() {
  const nomeBruto = obterNomeJogador() || 'Jogador';
  const req = xpParaProximoNivel();
  const feitas = estado.conquistasFeitas.length;
  const titulo = document.getElementById('perfil-titulo');
  const resumo = document.getElementById('perfil-resumo');
  const contador = document.getElementById('perfil-conquistas-contador');
  const listaEl = document.getElementById('lista-conquistas');
  if (titulo) {
    titulo.textContent = `${obterNomeExibicao(nomeBruto)} · Nível ${estado.nivelJogador}`;
    titulo.classList.toggle('nome-dev', ehNomeDev(nomeBruto));
  }
  if (resumo) {
    resumo.textContent = `XP: ${estado.xpJogador}/${req} | Renascimentos: ${estado.renascimentos} (${estado.multRenascimento.toFixed(2)}x) | Sala: ${estado.salaAtual + 1} | Chunk: ${estado.chunkAtual + 1} | Moedas: ${estado.moedas}`;
  }
  if (contador) contador.textContent = `${feitas}/${CONQUISTAS.length}`;
  if (!listaEl) return;

  listaEl.replaceChildren(...CONQUISTAS.map((q) => {
    const ok = estado.conquistasFeitas.includes(q.id);
    const atual = ok ? q.meta : Math.min(q.meta, q.valor());
    const card = criarElemento('div', ok ? ['conquista-card', 'concluida'] : ['conquista-card']);
    const info = criarElemento('div', ['conquista-info']);
    info.style.flex = '1';
    const barra = criarElemento('progress');
    barra.max = q.meta;
    barra.value = atual;
    barra.style.cssText = 'width:100%;height:6px;accent-color:#22c55e;';
    info.append(
      criarElemento('span', ['conquista-nome'], `${ok ? '✓ ' : ''}${q.nome}`),
      criarElemento('span', ['conquista-desc'], q.desc),
      barra,
      criarElemento('span', ['conquista-desc'], `${atual}/${q.meta}`)
    );
    card.append(info, criarElemento('span', ['conquista-premio'], `+${q.premioMoedas}💰 · +${q.premioXp} XP`));
    return card;
  }));
}

function abrirModalJogador(aoConfirmar) {
  const modal = document.getElementById('modal-jogador');
  const input = document.getElementById('input-nome-jogador');
  const btn = document.getElementById('btn-confirmar-jogador');
  if (!modal || !input || !btn) return aoConfirmar(obterNomeJogador() || 'Jogador');
  input.value = obterNomeJogador();
  abrirModal(modal);
  input.focus();
  const confirmar = () => {
    const nome = input.value.trim() || 'Jogador';
    salvarNomeJogador(nome);
    aplicarStatusDevPorNome(nome);
    fecharModal(modal);
    btn.removeEventListener('click', confirmar);
    input.removeEventListener('keydown', onKey);
    atualizarBannerJogador();
    aoConfirmar(nome);
  };
  const onKey = (e) => { if (e.key === 'Enter') confirmar(); };
  btn.addEventListener('click', confirmar);
  input.addEventListener('keydown', onKey);
}

function configurarPerfil() {
  const banner = document.getElementById('banner-jogador');
  const modal = document.getElementById('modal-perfil');
  const btnFechar = document.getElementById('btn-fechar-perfil');
  const btnTrocar = document.getElementById('btn-trocar-nome');
  banner?.addEventListener('click', (e) => {
    e.stopPropagation();
    renderizarPerfil();
    abrirModal(modal);
  });
  btnFechar?.addEventListener('click', () => fecharModal(modal));
  modal?.addEventListener('click', (e) => { if (e.target === modal) fecharModal(modal); });
  btnTrocar?.addEventListener('click', () => {
    fecharModal(modal);
    abrirModalJogador((nome) => {
      atualizarSaudacaoTutorial(nome);
      atualizarBannerJogador();
    });
  });
}

// --- PARTE 17: PAINEL ADM ---
function configurarPainelAdm() {
  const porId = (id) => document.getElementById(id);
  const backdrop = porId('modal-adm');
  const input = porId('adm-senha');
  const erro = porId('adm-erro');
  if (!backdrop) return;
  const mostrar = () => {
    porId('adm-bloqueio')?.classList.toggle('oculto', admDesbloqueado);
    porId('adm-acoes')?.classList.toggle('oculto', !admDesbloqueado);
    if (erro) erro.textContent = '';
    if (input) input.value = '';
  };
  const entrar = () => {
    if (!input || input.value.trim() !== SENHA_ADM) {
      if (erro) erro.textContent = 'Senha incorreta.';
      return;
    }
    admDesbloqueado = true;
    mostrar();
    tocarEfeito('poder');
  };
  porId('btn-adm-canto')?.addEventListener('click', () => { mostrar(); abrirModal(backdrop); });
  porId('adm-fechar')?.addEventListener('click', () => fecharModal(backdrop));
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) fecharModal(backdrop); });
  porId('adm-entrar')?.addEventListener('click', entrar);
  input?.addEventListener('keydown', (e) => { if (e.key === 'Enter') entrar(); });
  const acao = (id, fn) => porId(id)?.addEventListener('click', () => { fn(); sincronizarHUD(); salvarJogoSeguro(); });
  acao('adm-moedas', () => { estado.moedas += 100000; });
  acao('adm-chunk', () => { estado.eliminadosChunk = VIRUS_POR_CHUNK; avancarSeChunkCompleta(); });
  acao('adm-furia', () => { estado.furiaAte = Math.max(Date.now(), estado.furiaAte) + 30000; });
  acao('adm-sobrecarga', () => { estado.sobrecargaAte = Math.max(Date.now(), estado.sobrecargaAte) + 30000; });
  acao('adm-reciclar', () => { venderDireto(estado.inventario); estado.inventario = 0; });
  acao('adm-robo', () => {
    const atual = getNivel('robo');
    if (atual >= MAX_ROBOS) return;
    estado.niveis.robo = atual + 1;
    estado.roboBaterias[atual] = 100;
  });
  acao('adm-vermelho', spawnarVirusVermelho);
  acao('adm-mult', () => { estado.multiplicadorVenda = Number((estado.multiplicadorVenda + 1).toFixed(2)); });
}

// --- PARTE 18: ASCENSÃO, CONFIRMAÇÃO E CUTSCENE ---
function executarRenascimento() {
  if (!salaDesbloqueada(2)) {
    mostrarBalaoMarco('Libere a Sala 3 para habilitar a Ascensão.');
    return false;
  }
  const custo = custoRenascimento();
  if (estado.moedas < custo) return false;

  const potencial = obterProximoMultRenascimento();
  const preservado = {
    renascimentos: (estado.renascimentos || 0) + 1,
    multRenascimento: Number(Math.max(estado.multRenascimento || 1.0, potencial).toFixed(2)),
    poderesPermanentes: Array.isArray(estado.poderesPermanentes) ? [...estado.poderesPermanentes] : [],
    escolhaChunk15Feita: Boolean(estado.escolhaChunk15Feita),
    nivelJogador: estado.nivelJogador,
    xpJogador: estado.xpJogador,
    totalCliques: estado.totalCliques,
    totalVendas: estado.totalVendas,
    totalVariaveis: estado.totalVariaveis,
    conquistasFeitas: Array.isArray(estado.conquistasFeitas) ? [...estado.conquistasFeitas] : [],
    volume: estado.volume,
    mutado: estado.mutado,
    musicaAtiva: estado.musicaAtiva,
    tutorialConcluido: estado.tutorialConcluido
  };

  sobraObras = 0;
  segVermelho = 0;
  dormirBrincalhao();
  removerVirusVermelho();
  Object.assign(estado, estadoPadrao(), preservado);
  sincronizarSalaComEstado();
  tocarEfeito('chunk');
  preencherArena();
  sincronizarHUD();
  renderizarMapa();
  salvarJogoSeguro();
  mostrarBalaoMarco(`Renascimento #${estado.renascimentos} concluído! Bônus permanente: ${estado.multRenascimento.toFixed(2)}x.`);
  return true;
}

function garantirCutsceneAscensao() {
  let overlay = document.getElementById('cutscene-ascensao');
  if (overlay) {
    overlay.classList.remove('ativa');
    return overlay;
  }
  overlay = criarElemento('div', ['cutscene-ascensao']);
  overlay.id = 'cutscene-ascensao';
  overlay.append(
    criarElemento('div', ['cutscene-anel']),
    criarElemento('span', ['cutscene-tag'], 'ASCENSÃO EM CURSO'),
    criarElemento('strong', ['cutscene-titulo'], 'REINICIANDO A CÉLULA...'),
    criarElemento('small', ['cutscene-sub'], 'Gravando multiplicador permanente')
  );
  document.body.appendChild(overlay);
  return overlay;
}

function fecharConfirmacaoRenascimento() {
  document.getElementById('janela-confirmacao-ascensao')?.classList.remove('ativa');
}

function fecharModalAscensao() {
  document.getElementById('janela-ascensao-fixa')?.classList.remove('ativa');
}

function garantirConfirmacaoRenascimento() {
  let modal = document.getElementById('janela-confirmacao-ascensao');
  if (modal) return modal;
  modal = criarElemento('div', ['janela-confirmacao-ascensao']);
  modal.id = 'janela-confirmacao-ascensao';
  const card = criarElemento('div', ['confirmacao-ascensao-card']);
  const boxMult = criarElemento('div', ['confirmacao-mult-box']);
  const valorMult = criarElemento('strong', [], '1.20x');
  valorMult.id = 'confirmacao-mult-valor';
  boxMult.append(valorMult, criarElemento('span', [], 'Multiplicador PERMANENTE'));
  const acoes = criarElemento('div', ['confirmacao-ascensao-acoes']);
  const btnCancelar = criarElemento('button', ['btn-confirmacao-cancelar'], 'Cancelar');
  btnCancelar.type = 'button';
  const btnFinal = criarElemento('button', ['btn-confirmacao-final'], 'Confirmar e Renascer');
  btnFinal.type = 'button';
  acoes.append(btnCancelar, btnFinal);
  card.append(
    criarElemento('h3', [], 'Tem certeza que deseja renascer?'),
    criarElemento('p', ['confirmacao-ascensao-alerta'], 'Você perderá o progresso atual em troca de um multiplicador permanente.'),
    boxMult,
    acoes
  );
  modal.appendChild(card);
  document.body.appendChild(modal);
  btnCancelar.addEventListener('click', fecharConfirmacaoRenascimento);
  modal.addEventListener('click', (e) => { if (e.target === modal) fecharConfirmacaoRenascimento(); });
  btnFinal.addEventListener('click', () => {
    const proximoMult = obterProximoMultRenascimento();
    fecharConfirmacaoRenascimento();
    fecharModalAscensao();
    cutsceneAscensaoAtiva = true;
    const overlay = garantirCutsceneAscensao();
    overlay.querySelector('.cutscene-sub').textContent = `Novo bônus permanente: ${proximoMult.toFixed(2)}x`;
    overlay.classList.add('ativa');
    setTimeout(() => {
      executarRenascimento();
      overlay.classList.remove('ativa');
      cutsceneAscensaoAtiva = false;
    }, 1400);
  });
  return modal;
}

function garantirModalRenascimento() {
  let btnAbrir = document.getElementById('gatilho-ascensao-fixo');
  if (!btnAbrir) {
    btnAbrir = criarElemento('button', [], 'Ascensão');
    btnAbrir.id = 'gatilho-ascensao-fixo';
    btnAbrir.type = 'button';
    document.body.appendChild(btnAbrir);
  }
  let modal = document.getElementById('janela-ascensao-fixa');
  if (!modal) {
    modal = criarElemento('div');
    modal.id = 'janela-ascensao-fixa';
    const card = criarElemento('div', ['janela-ascensao-card']);
    const topo = criarElemento('div', ['janela-ascensao-topo']);
    const btnFechar = criarElemento('button', [], '✕');
    btnFechar.type = 'button';
    topo.append(criarElemento('h2', [], 'Painel de Ascensão'), btnFechar);
    const metricas = criarElemento('div', ['ascensao-metricas']);
    const bonusValor = criarElemento('strong', [], '1.00x');
    bonusValor.id = 'ascensao-bonus-valor';
    const ciclosValor = criarElemento('strong', [], '0');
    ciclosValor.id = 'ascensao-ciclos-valor';
    const saldoValor = criarElemento('strong', [], '0');
    saldoValor.id = 'ascensao-saldo-valor';
    const m1 = criarElemento('div', ['ascensao-metrica']);
    const m2 = criarElemento('div', ['ascensao-metrica']);
    const m3 = criarElemento('div', ['ascensao-metrica']);
    m1.append(criarElemento('span', [], 'Multiplicador'), bonusValor);
    m2.append(criarElemento('span', [], 'Ciclos'), ciclosValor);
    m3.append(criarElemento('span', [], 'Saldo'), saldoValor);
    metricas.append(m1, m2, m3);
    const rodape = criarElemento('div', ['janela-ascensao-rodape']);
    const status = criarElemento('span');
    status.id = 'ascensao-status';
    const btnConfirmar = criarElemento('button', ['btn-renascer'], 'Ascender');
    btnConfirmar.type = 'button';
    btnConfirmar.id = 'btn-confirmar-ascensao';
    rodape.append(status, btnConfirmar);
    card.append(topo, metricas, rodape);
    modal.appendChild(card);
    document.body.appendChild(modal);
    btnFechar.addEventListener('click', fecharModalAscensao);
    modal.addEventListener('click', (e) => { if (e.target === modal) fecharModalAscensao(); });
    btnConfirmar.addEventListener('click', () => {
      if (!salaDesbloqueada(2) || estado.moedas < custoRenascimento()) return;
      garantirConfirmacaoRenascimento();
      document.getElementById('confirmacao-mult-valor').textContent = `${obterProximoMultRenascimento().toFixed(2)}x`;
      document.getElementById('janela-confirmacao-ascensao').classList.add('ativa');
    });
  }
  return { modal, btnAbrir };
}

function atualizarPainelRenascimento() {
  const { btnAbrir } = garantirModalRenascimento();
  const desb = salaDesbloqueada(2);
  btnAbrir.classList.toggle('sem-asc', !desb);
  const custo = custoRenascimento();
  const pode = desb && estado.moedas >= custo;
  const prox = obterProximoMultRenascimento();
  const bonusEl = document.getElementById('ascensao-bonus-valor');
  const ciclosEl = document.getElementById('ascensao-ciclos-valor');
  const saldoEl = document.getElementById('ascensao-saldo-valor');
  const statusEl = document.getElementById('ascensao-status');
  const btnConf = document.getElementById('btn-confirmar-ascensao');
  if (bonusEl) bonusEl.textContent = `${estado.multRenascimento.toFixed(2)}x → ${prox.toFixed(2)}x`;
  if (ciclosEl) ciclosEl.textContent = `#${estado.renascimentos}`;
  if (saldoEl) saldoEl.textContent = `${estado.moedas} moedas`;
  if (statusEl) statusEl.textContent = !desb ? 'Libere a Sala 3.' : pode ? 'Pronto para ascender.' : `Faltam ${custo - estado.moedas} moedas.`;
  if (btnConf) {
    btnConf.disabled = !pode;
    btnConf.textContent = `Ascender · ${custo} moedas`;
  }
}

// --- PARTE 19: ESCOLHA ÚNICA DE PODER PERMANENTE (CHUNK 15) ---
function garantirModalPoderChunk15() {
  let modal = document.getElementById('modal-poder-chunk-15');
  if (modal) return modal;
  modal = criarElemento('div');
  modal.id = 'modal-poder-chunk-15';
  modal.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:18px;background:rgba(2,6,23,.94);backdrop-filter:blur(6px);';
  document.body.appendChild(modal);
  return modal;
}

function fecharModalPoderChunk15() {
  const modal = document.getElementById('modal-poder-chunk-15');
  modalPoderChunk15Aberto = false;
  if (modal) modal.style.display = 'none';
}

function abrirEscolhaPoderChunk15() {
  if (estado.escolhaChunk15Feita || modalPoderChunk15Aberto) return;
  const disponiveis = Object.keys(PODERES_PERMANENTES_C15).filter((id) => !temPoderPermanente(id));
  if (!disponiveis.length) {
    estado.escolhaChunk15Feita = true;
    salvarJogoSeguro();
    return;
  }

  modalPoderChunk15Aberto = true;
  const modal = garantirModalPoderChunk15();
  const opcoes = disponiveis.sort(() => Math.random() - 0.5).slice(0, 3);
  const titulo = criarElemento('h2', [], 'Chunk 15 alcançada — Escolha 1 Poder Permanente');
  titulo.style.cssText = 'color:#f8fafc;margin:0 0 6px;text-align:center;';

  const botoes = opcoes.map((id) => {
    const info = PODERES_PERMANENTES_C15[id];
    const btn = criarElemento('button');
    btn.type = 'button';
    btn.style.cssText = 'width:min(460px,92vw);padding:16px 18px;border-radius:12px;border:1px solid #38bdf8;background:#0f172a;color:#f8fafc;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:4px;';
    btn.append(criarElemento('strong', [], info.nome), criarElemento('span', [], info.desc));
    btn.addEventListener('click', () => {
      if (!estado.poderesPermanentes.includes(id)) estado.poderesPermanentes.push(id);
      estado.escolhaChunk15Feita = true;
      if (id === 'frota') {
        estado.niveis.robo = MAX_ROBOS;
        sincronizarBateriasEstado();
        sincronizarSpritesFerramentas();
      }
      VIRUS_POR_CHUNK = virusDoChunk();
      estado.eliminadosChunk = Math.min(estado.eliminadosChunk, Math.max(0, VIRUS_POR_CHUNK - 1));
      fecharModalPoderChunk15();
      preencherArena();
      renderizarLoja(true);
      sincronizarHUD();
      salvarJogoSeguro();
      mostrarBalaoMarco(`Poder permanente ativado: ${info.nome}!`);
    });
    return btn;
  });

  modal.replaceChildren(titulo, ...botoes);
  modal.style.display = 'flex';
}

function verificarGatilhoPoderChunk15() {
  if (!jogoIniciado || tutorialAtivo || cutsceneAscensaoAtiva || estado.escolhaChunk15Feita || modalPoderChunk15Aberto) return;
  if (estado.chunkAtual >= 14 || maiorChunkAlcanco() >= 14) {
    abrirEscolhaPoderChunk15();
  }
}

// --- PARTE 20: COMPRA E COMPONENTES VISUAIS DA LOJA ---
function comprar(custo, efeito, som = 'compra') {
  if (estado.moedas < custo) return;
  estado.moedas -= custo;
  efeito();
  tocarEfeito(som);
  checarConquistas();
  sincronizarHUD();
  salvarJogoSeguro();
}

function criarBotaoLoja({ titulo, status, desc, custoTexto, custoOk, disabled, onClick }) {
  const btn = criarElemento('button', ['item-loja-btn']);
  btn.type = 'button';
  btn.disabled = disabled;
  const topo = criarElemento('div', ['item-loja-topo']);
  topo.append(criarElemento('span', [], titulo), criarElemento('span', ['item-loja-status'], status));
  const custoEl = criarElemento('div', ['item-loja-custo'], custoTexto);
  aplicarCorCusto(custoEl, custoOk);
  btn.append(topo, criarElemento('div', ['item-loja-desc'], desc), custoEl);
  btn.addEventListener('click', onClick);
  return btn;
}

function criarBotaoSub(classe, label, custo, pode, efeito) {
  const btn = criarElemento('button', [classe]);
  btn.type = 'button';
  btn.disabled = !pode;
  const custoEl = criarElemento('strong', [], String(custo));
  aplicarCorCusto(custoEl, pode);
  btn.append(criarElemento('span', [], label), custoEl);
  btn.addEventListener('click', () => comprar(custo, efeito));
  return btn;
}

function criarBloqueioChunk(chunkReq) {
  const req = Math.max(1, numeroSeguro(chunkReq, 1, 1));
  return criarElemento('div', ['bloqueio-chunk-badge'], `Desbloqueia na chunk ${req}`);
}

function criarCaixa(classe, chunkReq) {
  const caixa = criarElemento('div', [classe]);
  if (!chunkDesbloqueada(chunkReq)) {
    caixa.classList.add('bloqueado-chunk');
    caixa.appendChild(criarBloqueioChunk(chunkReq));
  }
  return caixa;
}

// --- PARTE 21: RENDERIZAÇÃO DE ROBÔS, CONSTRUÇÕES E LOJA ---
function renderizarCaixaRobo(boxEquip) {
  const req = ROBO_CONFIG.base.chunkDesbloqueio;
  const nivRobo = Math.min(MAX_ROBOS, getNivel('robo'));
  const maxRobo = nivRobo >= MAX_ROBOS;
  const bloqueado = !chunkDesbloqueada(req);
  const custoRobo = getCustoConfig(ROBO_CONFIG.base, nivRobo);
  const podeRobo = !bloqueado && !maxRobo && estado.moedas >= custoRobo;
  const caixa = criarCaixa('caixa-drone', req);

  caixa.appendChild(criarBotaoLoja({
    titulo: 'Robô Aspirador',
    status: `${nivRobo}/${MAX_ROBOS}`,
    desc: 'Coleta vírus comuns e quebra vírus resistentes em 3 hits.',
    custoTexto: bloqueado ? `Chunk ${req + 1}` : maxRobo ? 'LIMITE ATINGIDO' : `${custoRobo} moedas`,
    custoOk: !bloqueado && (maxRobo || podeRobo),
    disabled: !podeRobo,
    onClick: () => comprar(custoRobo, () => {
      estado.niveis.robo = nivRobo + 1;
      estado.roboBaterias[nivRobo] = 100;
    })
  }));

  if (nivRobo >= 1) {
    const sub = criarElemento('div', ['caixa-drone-sub']);
    [
      ['velocidade', 'roboVelocidadeNivel', 'Velocidade'],
      ['carga', 'roboCargaNivel', 'Recarga'],
      ['descarga', 'roboDescargaNivel', 'Economia'],
      ['eficiencia', 'roboEficienciaNivel', 'Eficiência']
    ].forEach(([id, campo, nome]) => {
      const chave = `robo_${id}`;
      const nivel = getNivel(chave);
      const custo = getCustoConfig(ROBO_CONFIG[id], nivel);
      sub.appendChild(criarBotaoSub('sub-btn-drone', `${nome} (Nv.${nivel})`, custo, estado.moedas >= custo, () => {
        estado.niveis[chave] = nivel + 1;
        estado[campo] += 1;
      }));
    });
    caixa.appendChild(sub);
  }
  boxEquip.appendChild(caixa);
}

function renderizarConstrucoes() {
  const aba = document.getElementById('aba-super-poderes');
  if (!aba) return;
  const maior = maiorChunkAlcanco();
  const itens = [];
  for (let i = 0; i < OBRAS.length; i++) {
    const [id, nome, base, renda] = OBRAS[i];
    const qtd = getNivel(`obra_${id}`);
    const anteriorOk = i === 0 || getNivel(`obra_${OBRAS[i - 1][0]}`) > 0;
    const chunkReq = i * 2;
    const visivel = i === 0 || anteriorOk || maior >= chunkReq + 2;
    if (!visivel) break;
    const preco = getCustoConfig({ custoBase: base, mult: 1.1501 }, qtd);
    const pode = estado.moedas >= preco;
    const caixa = criarElemento('div', ['item-loja-bloqueado-wrap']);
    caixa.appendChild(criarBotaoLoja({
      titulo: nome,
      status: `x${qtd}`,
      desc: `Rende ${String(renda).replace('.', ',')} moeda(s)/s.`,
      custoTexto: `${preco} moedas`,
      custoOk: pode,
      disabled: !pode,
      onClick: () => comprar(preco, () => {
        estado.niveis[`obra_${id}`] = qtd + 1;
        renderizarConstrucoes();
      })
    }));
    itens.push(caixa);
  }
  aba.replaceChildren(...itens);
}

function renderizarLoja(forcar = false) {
  const agora = performance.now();
  const sig = `${estado.chunkAtual}|${estado.moedas}|${estado.capacidadeInventario}|${estado.multRenascimento}|${JSON.stringify(estado.niveis)}|${estado.poderesPermanentes.join(',')}`;
  if (!forcar && (agora - ultimoRenderLojaMs < 250 || sig === assinaturaLojaCache)) return;
  ultimoRenderLojaMs = agora;
  assinaturaLojaCache = sig;

  const boxMelhorias = document.getElementById('aba-melhorias');
  const boxEquip = document.getElementById('aba-equipamentos');
  boxMelhorias?.replaceChildren();
  boxEquip?.replaceChildren();

  ITENS_LOJA.forEach((item) => {
    if (!boxMelhorias) return;
    if (item.id === 'intervalo_vermelho') {
      const liberados = Math.min(8, Math.floor(getNivel('vermelhos') / 10));
      if (getNivel('intervalo_vermelho') >= liberados) return;
    }
    const nivel = getNivel(item.id);
    const noLimite = (item.id === 'mochila' && nivel >= 10) ||
      (item.id === 'centrifuga' && nivel >= 10) ||
      (item.id === 'desconto' && nivel >= 5);
    const custo = getCustoItem(item);
    const pode = !noLimite && estado.moedas >= custo;
    const desc = item.id === 'mochila'
      ? (nivel < 10 ? `Armazenamento: ${CAP_MOCHILA[nivel]} → ${CAP_MOCHILA[nivel + 1]}.` : 'Armazenamento no máximo: 500.')
      : item.desc;
    const caixa = criarCaixa('item-loja-bloqueado-wrap', item.chunkDesbloqueio);
    caixa.appendChild(criarBotaoLoja({
      titulo: item.nome,
      status: `Nv.${nivel}`,
      desc,
      custoTexto: noLimite ? 'LIMITE ATINGIDO' : `${custo} moedas`,
      custoOk: noLimite || pode,
      disabled: !pode,
      onClick: () => comprar(custo, () => {
        estado.niveis[item.id] = nivel + 1;
        item.acao();
      })
    }));
    boxMelhorias.appendChild(caixa);
  });

  if (boxEquip) renderizarCaixaRobo(boxEquip);
  renderizarConstrucoes();
}

// --- PARTE 22: AVISOS, ETAPAS PROGRESSIVAS E SINCRONIZAÇÃO DO HUD ---
function garantirBalaoNovidade() {
  if (balaoNovidadeEl) return balaoNovidadeEl;
  balaoNovidadeEl = criarElemento('div', ['oculto']);
  balaoNovidadeEl.id = 'novidade';
  const titulo = criarElemento('strong');
  const texto = criarElemento('div');
  const ok = criarElemento('button', [], 'Entendi');
  ok.type = 'button';
  balaoNovidadeEl.append(titulo, texto, ok);
  document.body.appendChild(balaoNovidadeEl);
  const proxima = () => {
    if (!balaoNovidadeEl.classList.contains('oculto') || !filaNovidades.length || tutorialAtivo || !jogoIniciado) return;
    [titulo.textContent, texto.textContent] = filaNovidades.shift();
    balaoNovidadeEl.classList.remove('oculto');
  };
  ok.addEventListener('click', () => {
    balaoNovidadeEl.classList.add('oculto');
    proxima();
  });
  return balaoNovidadeEl;
}

function mostrarBalaoMarco(_msg) {}

function liberarEtapasProgressivas() {
  const ETAPAS = [
    [2, '#banner-jogador', 'Seu perfil'],
    [3, '[data-aba="aba-equipamentos"]', 'A aba Equipamentos'],
    [6, '[data-aba="aba-super-poderes"]', 'Construções'],
    [10, '#btn-abrir-salas, #seletor-salas-exposto', 'A troca de salas'],
    [15, '#gatilho-ascensao-fixo', 'A Ascensão']
  ];
  const maior = 1 + maiorChunkAlcanco();
  const tudo = estado.renascimentos > 0;
  if (!Array.isArray(estado.niveis.avisados)) estado.niveis.avisados = [];
  ETAPAS.forEach(([chunk, seletor]) => {
    const aberto = tudo || maior >= chunk;
    document.querySelectorAll(seletor).forEach((n) => n.classList.toggle('trancado', !aberto));
    if (aberto && !estado.niveis.avisados.includes(chunk)) estado.niveis.avisados.push(chunk);
  });
}

function sincronizarHUD() {
  hudSujo = false;
  estado.capacidadeInventario = CAP_MOCHILA[Math.min(10, getNivel('mochila'))];
  garantirSalasNoSelect();

  const cap = Math.max(1, estado.capacidadeInventario);
  const inv = Math.max(0, Math.min(cap, estado.inventario));
  if (inv >= cap && temPoderPermanente('venda')) {
    venderDireto(estado.inventario);
    estado.inventario = 0;
  }
  const invAtual = Math.max(0, Math.min(cap, estado.inventario));
  const cheio = invAtual >= cap;
  const pctChunk = Math.min(100, Math.round((estado.eliminadosChunk / Math.max(1, VIRUS_POR_CHUNK)) * 100));
  const pctGlobal = progressoGlobalPct();
  const ciclosSala = estado.progressoSalas[estado.salaAtual]?.ciclosConcluidos || 0;

  const avisoEl = document.getElementById('aviso-armazenamento');
  if (avisoEl) {
    avisoEl.classList.toggle('oculto', !cheio);
    avisoEl.style.display = cheio ? 'block' : 'none';
  }
  if (typeof avisoCheioTela !== 'undefined') {
    avisoCheioTela.classList.toggle('oculto', !cheio || temPoderPermanente('venda'));
  }
  if (el.barraInventarioFill) el.barraInventarioFill.style.width = `${(invAtual / cap) * 100}%`;
  if (el.textoInventario) el.textoInventario.textContent = `${invAtual}/${cap}`;
  if (el.hudMoedas) el.hudMoedas.textContent = String(estado.moedas);
  if (el.textoBonusVenda) el.textoBonusVenda.textContent = `Mult: ${multiplicadorEfetivo().toFixed(2)}x · +${estado.bonusMoedaVenda}`;
  if (el.textoRestanteChunk) el.textoRestanteChunk.textContent = `Chunk ${estado.chunkAtual + 1}: ${estado.eliminadosChunk}/${VIRUS_POR_CHUNK} (${pctChunk}%)`;
  if (el.barraChunkFill) el.barraChunkFill.style.width = `${pctChunk}%`;
  if (el.tituloSala) {
    const ultima = estado.salaAtual === NOMES_SALAS.length - 1;
    el.tituloSala.textContent = `${NOMES_SALAS[estado.salaAtual]} · ${ciclosSala}/${CICLOS_PARA_PROXIMA_SALA}${ultima ? '' : ` (próxima no chunk ${CHUNK_DESBLOQUEIO_SALA})`}`;
  }
  if (el.barraGlobalFill) el.barraGlobalFill.style.width = `${pctGlobal}%`;
  if (el.textoGlobalPct) el.textoGlobalPct.textContent = `${pctGlobal}%`;

  const badges = [];
  if (multiplicadorSalaAtual() > 1.0) badges.push(`SALA ${multiplicadorSalaAtual().toFixed(2)}x`);
  if (estado.multRenascimento > 1.0) badges.push(`RENASCIMENTO ${estado.multRenascimento.toFixed(2)}x`);
  estado.poderesPermanentes.forEach((id) => {
    if (PODERES_PERMANENTES_C15[id]) badges.push(`PERM: ${PODERES_PERMANENTES_C15[id].nome}`);
  });
  const sig = badges.join('|');
  if (sig !== assinaturaBuffsCache && el.statusBuffs) {
    assinaturaBuffsCache = sig;
    el.statusBuffs.replaceChildren(...badges.map((t) => criarElemento('span', ['badge-buff'], t)));
  }

  if (el.controleVolume) el.controleVolume.value = String(estado.volume);
  if (el.btnMutar) el.btnMutar.textContent = estado.mutado ? 'Desmutar' : 'Mutar';
  if (el.btnToggleMusica) el.btnToggleMusica.textContent = estado.musicaAtiva ? 'Pausar Música' : 'Tocar Música';
  if (el.seletorSala) el.seletorSala.value = String(estado.salaAtual);

  el.arenaVirus?.style.setProperty('--cor-virus', TEMAS[estado.salaAtual][1]);
  garantirCamadaFerramentas();
  if (temPoderPermanente('frota')) estado.niveis.robo = MAX_ROBOS;
  sincronizarSpritesFerramentas();
  liberarEtapasProgressivas();
  atualizarBannerJogador();
  atualizarPainelRenascimento();
  renderizarLoja();
  atualizarCofreSenha();
  verificarGatilhoPoderChunk15();
}

// --- PARTE 23: TROCA DE SALA, SELETOR E MAPA ---
function trocarParaSala(alvo) {
  const indice = Math.max(0, Math.min(NOMES_SALAS.length - 1, Number(alvo) || 0));
  if (!salaDesbloqueada(indice)) {
    if (el.seletorSala) el.seletorSala.value = String(estado.salaAtual);
    renderizarSeletorSalasExposto();
    return;
  }
  salvarSalaAtualNoSlot();
  estado.salaAtual = indice;
  sincronizarSalaComEstado();
  removerVirusVermelho();
  menuSalasAberto = false;
  sincronizarHUD();
  preencherArena();
  renderizarMapa();
  salvarJogoSeguro();
}

function criarBotoesSalas() {
  garantirProgressoSalas();
  return NOMES_SALAS.map((_, i) => {
    const desb = salaDesbloqueada(i);
    const slot = estado.progressoSalas[i];
    const chunkSala = (slot?.chunkAtual || 0) + 1;
    const chunkAnt = i > 0 ? (estado.progressoSalas[i - 1]?.chunkAtual || 0) + 1 : CHUNK_DESBLOQUEIO_SALA;
    const btn = criarElemento('button', ['sala-item-exposto', desb ? 'desbloqueada' : 'bloqueada', i === estado.salaAtual ? 'ativa' : ''].filter(Boolean));
    btn.type = 'button';
    btn.disabled = !desb;
    btn.setAttribute('aria-disabled', String(!desb));
    btn.append(
      criarElemento('span', ['sala-cadeado-exposto'], desb ? '🔓' : '🔒'),
      criarElemento('span', ['sala-rotulo-exposto'], `S${i + 1} · C${chunkSala}`),
      criarElemento('strong', ['sala-mult-exposto'], desb ? `${MULT_POR_SALA[i].toFixed(2)}x` : `C${chunkAnt}/${CHUNK_DESBLOQUEIO_SALA}`)
    );
    if (desb) btn.addEventListener('click', () => trocarParaSala(i));
    return btn;
  });
}

function garantirSeletorSalasExposto() {
  if (!btnAbrirSalas) {
    btnAbrirSalas = document.getElementById('btn-abrir-salas') || criarElemento('button', ['oculto'], 'Salas');
    btnAbrirSalas.id = 'btn-abrir-salas';
    btnAbrirSalas.type = 'button';
    if (!btnAbrirSalas.isConnected) document.body.appendChild(btnAbrirSalas);
    btnAbrirSalas.addEventListener('click', (e) => {
      e.stopPropagation();
      menuSalasAberto = !menuSalasAberto;
      assinaturaSalasCache = '';
      renderizarSeletorSalasExposto();
    });
  }
  if (!seletorSalasExposto) {
    seletorSalasExposto = document.getElementById('seletor-salas-exposto') || criarElemento('div', ['oculto']);
    seletorSalasExposto.id = 'seletor-salas-exposto';
    if (!seletorSalasExposto.isConnected) document.body.appendChild(seletorSalasExposto);
  }
  if (!containerSalasMapa && el.modalEstatisticas) {
    containerSalasMapa = document.getElementById('mapa-salas-lista');
    if (!containerSalasMapa) {
      const box = criarElemento('div', ['mapa-salas-box']);
      box.appendChild(criarElemento('h3', [], 'Salas e Multiplicadores'));
      containerSalasMapa = criarElemento('div', ['mapa-salas-lista']);
      containerSalasMapa.id = 'mapa-salas-lista';
      box.appendChild(containerSalasMapa);
      el.modalEstatisticas.appendChild(box);
    }
  }
}

function renderizarSeletorSalasExposto() {
  garantirSeletorSalasExposto();
  if (!seletorSalasExposto || !btnAbrirSalas) return;
  garantirProgressoSalas();
  const telaInicialVisivel = !document.getElementById('tela-inicial')?.classList.contains('oculta');
  const podeMostrar = jogoIniciado && !telaInicialVisivel;
  if (!podeMostrar) menuSalasAberto = false;
  const sig = [estado.salaAtual, menuSalasAberto, podeMostrar, ...estado.progressoSalas.map((s) => `${s.chunkAtual}-${s.ciclosConcluidos}`)].join('|');
  if (sig === assinaturaSalasCache) return;
  assinaturaSalasCache = sig;

  btnAbrirSalas.classList.toggle('oculto', !podeMostrar);
  btnAbrirSalas.textContent = `Sala ${estado.salaAtual + 1} · ${multiplicadorSalaAtual().toFixed(2)}x`;
  seletorSalasExposto.classList.toggle('oculto', !menuSalasAberto);
  seletorSalasExposto.replaceChildren(...criarBotoesSalas());
  containerSalasMapa?.replaceChildren(...criarBotoesSalas());
}

function garantirSalasNoSelect() {
  if (!el.seletorSala) return;
  garantirProgressoSalas();
  if (el.seletorSala.options.length !== NOMES_SALAS.length) {
    el.seletorSala.replaceChildren(...NOMES_SALAS.map((_, i) => {
      const opt = criarElemento('option');
      opt.value = String(i);
      return opt;
    }));
  }
  for (let i = 0; i < NOMES_SALAS.length; i++) {
    const opt = el.seletorSala.options[i];
    const desb = salaDesbloqueada(i);
    const chunkAnt = i > 0 ? (estado.progressoSalas[i - 1]?.chunkAtual || 0) + 1 : CHUNK_DESBLOQUEIO_SALA;
    opt.disabled = !desb;
    opt.textContent = desb ? `Sala ${String(i + 1).padStart(2, '0')} (${MULT_POR_SALA[i].toFixed(2)}x)` : `Sala ${String(i + 1).padStart(2, '0')} · C${chunkAnt}/${CHUNK_DESBLOQUEIO_SALA}`;
  }
  renderizarSeletorSalasExposto();
}

function renderizarMapa() {
  const celulas = Array.from({ length: CHUNKS_POR_SALA }, (_, i) => {
    const cls = ['mapa-celula'];
    if (i < estado.chunkAtual) cls.push('concluida');
    else if (i === estado.chunkAtual) cls.push('atual');
    return criarElemento('span', cls);
  });
  document.getElementById('grade-mapa')?.replaceChildren(...celulas);
  const ciclosSala = estado.progressoSalas[estado.salaAtual]?.ciclosConcluidos || 0;
  const resumo = document.getElementById('resumo-estatisticas');
  if (resumo) {
    resumo.textContent = `${NOMES_SALAS[estado.salaAtual]} | Ciclos: ${ciclosSala}/${CICLOS_PARA_PROXIMA_SALA} | Chunk: ${estado.chunkAtual + 1}/${CHUNKS_POR_SALA} | Moedas: ${estado.moedas}`;
  }
  renderizarSeletorSalasExposto();
  atualizarPainelRenascimento();
}

// --- PARTE 24: COFRE DE 10 DÍGITOS E CARTA INICIAL ---
let cofreSenha = null;
function carregarCofreSenha() {
  try { cofreSenha = JSON.parse(localStorage.getItem(CHAVE_COFRE)); } catch (_) {}
  if (!cofreSenha) {
    cofreSenha = { senha: Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)), abertos: [], lida: false };
    try { localStorage.setItem(CHAVE_COFRE, JSON.stringify(cofreSenha)); } catch (_) {}
  }
}

function abrirCartaCofre() {
  const HISTORIA = [
    'Em 2010, um homem comprou 1 milhão de bitcoins, salvou a senha da carteira num pendrive e o trancou num armário. Anos depois, descobriu que a memória havia sido corrompida por 1 milhão de vírus.',
    'O sistema dividiu a chave em 10 dígitos dentro de 10 câmaras virtuais. Limpe cada sala para revelar o próximo dígito.'
  ];
  const fundo = criarElemento('div');
  fundo.style.cssText = 'position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,6,23,.96);';
  const carta = criarElemento('div');
  carta.style.cssText = 'max-width:520px;max-height:90vh;overflow-y:auto;padding:28px;border-radius:6px;background:#f5ecd7;color:#3b2f1e;font:16px/1.6 Georgia,serif;';
  const botao = criarElemento('button', [], 'Continuar');
  botao.onclick = () => {
    cofreSenha.lida = true;
    try { localStorage.setItem(CHAVE_COFRE, JSON.stringify(cofreSenha)); } catch (_) {}
    fundo.remove();
  };
  carta.append(...HISTORIA.map((t) => criarElemento('p', [], t)), botao);
  fundo.appendChild(carta);
  document.body.appendChild(fundo);
}

let painelCofreEl = null;
function atualizarCofreSenha() {
  if (!cofreSenha) carregarCofreSenha();
  if (!painelCofreEl && document.getElementById('hud-esquerda')) {
    painelCofreEl = criarElemento('div');
    painelCofreEl.style.cssText = 'font:14px monospace;color:#fbbf24;cursor:pointer;letter-spacing:2px;';
    painelCofreEl.onclick = abrirCartaCofre;
    document.getElementById('hud-esquerda').appendChild(painelCofreEl);
  }
  let novo = false;
  estado.progressoSalas.forEach((sala, i) => {
    if ((sala.chunkAtual >= 25 || sala.ciclosConcluidos >= 1) && !cofreSenha.abertos.includes(i)) {
      cofreSenha.abertos.push(i);
      novo = true;
    }
  });
  if (novo) {
    try { localStorage.setItem(CHAVE_COFRE, JSON.stringify(cofreSenha)); } catch (_) {}
  }
  if (painelCofreEl) {
    painelCofreEl.textContent = '🔐 SENHA: ' + cofreSenha.senha.map((d, i) => (cofreSenha.abertos.includes(i) ? d : '_')).join(' ');
  }
}

// --- PARTE 25: VÍRUS VERMELHO E EFEITOS FLUTUANTES ---
function removerVirusVermelho() {
  clearTimeout(virusVermelhoTimer);
  virusVermelhoTimer = null;
  clearInterval(virusVermelhoIntervalo);
  virusVermelhoIntervalo = null;
  if (virusVermelhoAtivoEl) {
    virusVermelhoAtivoEl.remove();
    virusVermelhoAtivoEl = null;
  }
}

function mostrarNumeroSubindo(x, y, texto) {
  const container = el.camadaEfeitos || el.arenaVirus;
  if (!container) return;
  const tag = criarElemento('span', ['flutuante-garra', 'numero-subindo-vermelho'], texto);
  tag.style.left = `${x}px`;
  tag.style.top = `${y}px`;
  container.appendChild(tag);
  requestAnimationFrame(() => {
    tag.style.transform = 'translateY(-34px)';
    tag.style.opacity = '0';
  });
  setTimeout(() => tag.remove(), 900);
}

function duracaoVirusVermelhoSeg() {
  return 5.5 + Math.max(0, estado.virusVermelhoNivel - 1) * 1.0;
}

function spawnarVirusVermelho() {
  if (!el.arenaVirus) return;
  removerVirusVermelho();

  const margem = 18;
  const maxX = Math.max(margem, (arenaTamanho.width || 600) - 56 - margem);
  const maxY = Math.max(margem, (arenaTamanho.height || 360) - 64 - margem);
  const x = margem + Math.random() * (maxX - margem);
  const y = margem + Math.random() * (maxY - margem);

  const wrap = criarElemento('div', ['virus-vermelho-wrap']);
  wrap.style.left = `${Math.round(x)}px`;
  wrap.style.top = `${Math.round(y)}px`;

  let restante = Math.max(1, Math.ceil(duracaoVirusVermelhoSeg()));
  const contador = criarElemento('span', ['virus-vermelho-contador'], String(restante));
  const btn = criarElemento('button', ['virus-alvo', 'virus-vermelho'], '☣');
  btn.type = 'button';

  btn.addEventListener('click', () => {
    const ganho = Math.floor(14 * multiplicadorEfetivo() * 3.5) + estado.bonusMoedaVenda * 2;
    estado.moedas += ganho;
    estado.niveis.vermelhos = getNivel('vermelhos') + 1;
    tocarEfeito('poder');
    mostrarNumeroSubindo(Math.round(x + 28), Math.round(y + 18), `+${ganho}`);
    removerVirusVermelho();
    checarConquistas();
    sincronizarHUD();
    salvarJogoSeguro();
  });

  wrap.append(contador, btn);
  virusVermelhoAtivoEl = wrap;
  el.arenaVirus.appendChild(wrap);

  virusVermelhoIntervalo = setInterval(() => {
    restante -= 1;
    if (restante <= 0) {
      removerVirusVermelho();
      return;
    }
    contador.textContent = String(restante);
  }, 1000);

  virusVermelhoTimer = setTimeout(removerVirusVermelho, Math.round(duracaoVirusVermelhoSeg() * 1000));
}

function tentarSpawnarVirusVermelho() {
  if (!jogoIniciado || tutorialAtivo || document.hidden || explicandoVermelho || virusVermelhoAtivoEl || !el.arenaVirus) return;
  const intervalo = Math.max(140, 300 - 20 * getNivel('intervalo_vermelho'));
  if (++segVermelho < intervalo) return;
  segVermelho = 0;
  spawnarVirusVermelho();
  if (!getNivel('viuVermelho')) {
    explicandoVermelho = true;
    clearInterval(virusVermelhoIntervalo);
    clearTimeout(virusVermelhoTimer);
    const fundo = criarElemento('div');
    fundo.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:flex;align-items:flex-end;justify-content:center;padding:24px;background:rgba(2,6,23,.45);';
    const caixa = criarElemento('div', ['tutorial-balao'], 'Este é o vírus vermelho! Ele some rápido, mas vale muitas moedas. A cada 10 que você pegar, libera uma melhoria para ele aparecer mais vezes.');
    caixa.style.maxWidth = '440px';
    const ok = criarElemento('button', [], 'Entendi');
    ok.onclick = () => {
      fundo.remove();
      explicandoVermelho = false;
      estado.niveis.viuVermelho = 1;
      spawnarVirusVermelho();
    };
    caixa.appendChild(ok);
    fundo.appendChild(caixa);
    document.body.appendChild(fundo);
  }
}

// --- PARTE 26: BASE DE CARREGAMENTO E SPRITES DOS ROBÔS ---
function posicionarBaseCarregamento() {
  if (!baseCarregamentoEl) return;
  const { x, y } = obterCoordenadasBase();
  baseCarregamentoEl.style.position = 'absolute';
  baseCarregamentoEl.style.left = '0px';
  baseCarregamentoEl.style.top = '0px';
  baseCarregamentoEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  baseCarregamentoEl.style.zIndex = '4';
  baseCarregamentoEl.style.pointerEvents = 'none';
}

function garantirCamadaFerramentas() {
  if (!el.arenaVirus) return null;
  if (!camadaFerramentas) {
    camadaFerramentas = document.getElementById('camada-ferramentas') || criarElemento('div');
    camadaFerramentas.id = 'camada-ferramentas';
    if (!camadaFerramentas.isConnected) el.arenaVirus.appendChild(camadaFerramentas);
  }
  if (!baseCarregamentoEl) {
    baseCarregamentoEl = document.getElementById('base-carregamento-robo');
    if (!baseCarregamentoEl) {
      baseCarregamentoEl = criarElemento('div', [], '🔋 BASE');
      baseCarregamentoEl.id = 'base-carregamento-robo';
      el.arenaVirus.appendChild(baseCarregamentoEl);
    }
  }
  posicionarBaseCarregamento();
  return camadaFerramentas;
}

function obterCoordenadasBase() {
  const w = arenaTamanho.width || 600;
  const h = arenaTamanho.height || 360;
  return { x: Math.max(48, w - 42), y: Math.max(48, h - 28) };
}

function mostrarFlutuanteGarra(x, y, texto = '-1') {
  const container = el.camadaEfeitos || el.arenaVirus;
  if (!container) return;
  const tag = criarElemento('span', ['flutuante-garra'], texto);
  tag.style.left = `${x}px`;
  tag.style.top = `${y}px`;
  container.appendChild(tag);
  setTimeout(() => tag.remove(), 780);
}

function sincronizarBateriasEstado() {
  if (!Array.isArray(estado.roboBaterias)) estado.roboBaterias = [100, 100, 100];
  while (estado.roboBaterias.length < MAX_ROBOS) estado.roboBaterias.push(100);
  estado.roboBaterias = estado.roboBaterias.slice(0, MAX_ROBOS).map((v) => numeroSeguro(v, 100, 0, 100));
}

function sincronizarSpritesFerramentas() {
  const camada = garantirCamadaFerramentas();
  if (!camada) return;
  sincronizarBateriasEstado();

  const nivRobo = Math.min(MAX_ROBOS, getNivel('robo'));
  const desejados = Array.from({ length: nivRobo }, (_, i) => ({ cls: 'robo', icone: '🤖', movel: true, indiceRobo: i }));
  if (spritesAtivos.length !== desejados.length || !spritesAtivos.every((s, i) => s.cls === desejados[i].cls)) {
    camada.replaceChildren();
    const w = arenaTamanho.width || 600;
    const h = arenaTamanho.height || 360;

    spritesAtivos = desejados.map((d) => {
      const node = criarElemento('div', ['ferramenta-sprite', d.cls]);
      node.appendChild(criarElemento('span', [], d.icone));
      const batSpan = criarElemento('small', ['robo-bateria-tag'], `${Math.round(estado.roboBaterias[d.indiceRobo])}%`);
      node.appendChild(batSpan);
      const x = 24 + Math.random() * Math.max(20, w - 48);
      const y = 24 + Math.random() * Math.max(20, h - 48);
      node.style.left = '0px';
      node.style.top = '0px';
      node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      camada.appendChild(node);
      return {
        cls: d.cls, movel: d.movel, indiceRobo: d.indiceRobo, node, batSpan, x, y,
        coletaTimerMs: 0, modo: 'coletando', alvoAtual: null, pausa: 0, turboAte: 0, toque: 0
      };
    });
  }

  if (baseCarregamentoEl) {
    baseCarregamentoEl.classList.toggle('oculto', nivRobo <= 0);
    posicionarBaseCarregamento();
  }
}

// --- PARTE 27: IA E COLETA DOS ROBÔS ---
function pulsarFerramenta(classe) {
  spritesAtivos.forEach((s) => {
    if (s.cls !== classe) return;
    s.node.classList.add('ativa-pulso');
    setTimeout(() => s.node.classList.remove('ativa-pulso'), 180);
  });
}

function escolherAlvoMaisProximo(x, y, alvos, excluirItem = null, apenasComuns = false) {
  let melhor = null;
  let menor = Infinity;
  for (let i = 0; i < alvos.length; i++) {
    const item = alvos[i];
    if (!item || item.morto || item === excluirItem) continue;
    if (apenasComuns && item.tipo !== 'comum') continue;
    const d = (item.cx - x) ** 2 + (item.cy - y) ** 2;
    if (d < menor) { menor = d; melhor = item; }
  }
  return melhor ? { item: melhor } : null;
}

function podeRoboMirar(v) {
  return Boolean(v && !v.morto && (v.tipo === 'comum' || v.tipo === 'resistente'));
}

function acertarResistenteComRobo(v, agora) {
  if (!v || v.morto || v.tipo !== 'resistente' || agora < (v.proximoHit || 0)) return;
  v.proximoHit = agora + 700;
  v.golpes = (v.golpes || 0) + 1;
  if (v.golpes < 3) {
    v.el.style.opacity = String(1 - v.golpes * 0.25);
    return;
  }
  const valor = Math.ceil(multiplicadorEfetivo() * 3);
  const { cx, cy } = v;
  v.tipo = 'comum';
  eliminarVirus(v, 1, false, 'robo');
  venderDireto(1);
  estado.moedas += valor;
  mostrarFlutuanteGarra(cx, cy, `+${valor}`);
}

function aspirarComRobo(sprite) {
  if (!el.arenaVirus || !sprite || sprite.modo !== 'coletando' || !virusAtivos.length) return false;
  const noCaminho = virusAtivos.filter((v) => v && !v.morto && v.tipo === 'comum' && (v.cx - sprite.x) ** 2 + (v.cy - sprite.y) ** 2 <= 26 * 26);
  if (!noCaminho.length) return false;
  const lote = Math.min(eficienciaRoboLote(), noCaminho.length);
  for (let i = 0; i < lote; i++) {
    const alvo = noCaminho[i];
    if (alvo === sprite.alvoAtual) sprite.alvoAtual = null;
    eliminarVirus(alvo, 1, false, 'robo');
  }
  venderDireto(lote);
  if (el.hudMoedas) el.hudMoedas.textContent = String(estado.moedas);
  pulsarFerramenta('robo');
  return true;
}

// --- PARTE 28: ARENA, SPAWN, ELIMINAÇÃO E CHUNK ---
function sortearTipoVirus(i) {
  return estado.chunkAtual >= 4 && i % 50 === 49 ? 'resistente' : 'comum';
}

function criarVirusNaArena(x, y, idx, tipo = 'comum') {
  const icone = tipo === 'resistente' ? '◈' : TEMAS[estado.salaAtual][0] + '\uFE0E';
  const virus = criarElemento('button', ['virus-alvo', `virus-${tipo}`], icone);
  virus.type = 'button';
  virus.style.left = `${x}px`;
  virus.style.top = `${y}px`;
  const item = { el: virus, tipo, x, y, cx: x + TAMANHO_VIRUS / 2, cy: y + TAMANHO_VIRUS / 2, _idx: idx, morto: false, golpes: 0, proximoHit: 0 };
  virusPorElemento.set(virus, item);
  return item;
}

function marcarUltimoRebelde() {
  if (virusAtivos.length !== 1) return;
  const v = virusAtivos[0];
  if (!v || v.tipo === 'rebelde') return;
  v.tipo = 'rebelde';
  v.el.textContent = '🏳️';
}

function preencherArena() {
  if (!el.arenaVirus) return;
  dormirBrincalhao();
  const rect = el.arenaVirus.getBoundingClientRect();
  arenaTamanho.width = Math.max(120, rect.width || 600);
  arenaTamanho.height = Math.max(120, rect.height || 360);
  virusAtivos.forEach((v) => { v.morto = true; v.el?.remove(); });
  virusAtivos = [];
  garantirCamadaFerramentas();
  posicionarBaseCarregamento();

  const maxX = Math.max(8, arenaTamanho.width - TAMANHO_VIRUS - 6);
  const maxY = Math.max(8, arenaTamanho.height - TAMANHO_VIRUS - 6);
  const qtd = Math.max(0, VIRUS_POR_CHUNK - estado.eliminadosChunk);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < qtd; i++) {
    const item = criarVirusNaArena(Math.random() * maxX, Math.random() * maxY, i, sortearTipoVirus(i));
    virusAtivos.push(item);
    frag.appendChild(item.el);
  }
  marcarUltimoRebelde();
  el.arenaVirus.appendChild(frag);
  sincronizarSpritesFerramentas();
}

function avancarSeChunkCompleta() {
  if (estado.eliminadosChunk < VIRUS_POR_CHUNK) return;
  const chunkConcluido = estado.chunkAtual;
  const slot = estado.progressoSalas[estado.salaAtual];
  const premioBonus = Math.floor(VIRUS_POR_CHUNK * 0.2 * getNivel('bonus_chunk') * multiplicadorEfetivo());
  estado.moedas += premioBonus;

  if (estado.chunkAtual + 1 >= CHUNKS_POR_SALA) {
    slot.ciclosConcluidos = (slot.ciclosConcluidos || 0) + 1;
    estado.chunkAtual = 0;
  } else {
    estado.chunkAtual += 1;
  }
  estado.eliminadosChunk = 0;
  salvarSalaAtualNoSlot();
  VIRUS_POR_CHUNK = virusDoChunk();

  if ((chunkConcluido + 1) % 5 === 0) {
    const chave = `s${estado.salaAtual}_c${slot.ciclosConcluidos}_m${(chunkConcluido + 1) / 5}`;
    if (!estado.marcosChunksRecompensados.includes(chave)) {
      estado.marcosChunksRecompensados.push(chave);
      estado.moedas += Math.round(100 * (chunkConcluido + 1) * multiplicadorSalaAtual());
    }
  }

  removerVirusVermelho();
  tocarEfeito('chunk');
  preencherArena();
  checarConquistas();
  sincronizarHUD();
  salvarJogoSeguro();
}

function eliminarVirus(item, ganho = 1, guardarNoInventario = true, origem = 'clique') {
  if (!item || item.morto) return;
  if (guardarNoInventario && origem === 'clique' && inventarioEstaCheio() && !temPoderPermanente('venda')) return;
  if ((item.tipo === 'resistente' || item.tipo === 'rebelde') && origem !== 'clique' && origem !== 'robo') return;
  if (typeof brincalhaoVivo !== 'undefined' && brincalhaoVivo?.item === item) dormirBrincalhao();
  item.morto = true;
  item.el?.remove();
  const idx = virusAtivos.indexOf(item);
  if (idx >= 0) virusAtivos.splice(idx, 1);
  if (guardarNoInventario) estado.inventario = Math.min(estado.capacidadeInventario, estado.inventario + ganho);
  estado.eliminadosChunk += 1;
  salvarSalaAtualNoSlot();
  marcarUltimoRebelde();
  avancarSeChunkCompleta();
}

// --- PARTE 29: LOOP DE MOVIMENTO DOS ROBÔS ---
let ultimoFrame = performance.now();
function loopMovimento(agora) {
  const dt = Math.min(0.05, (agora - ultimoFrame) / 1000);
  ultimoFrame = agora;
  const base = obterCoordenadasBase();

  spritesAtivos.forEach((s) => {
    const turbo = agora < (s.turboAte || 0);
    s.node.style.filter = turbo ? 'hue-rotate(180deg) brightness(1.3)' : '';
    let bateria = estado.roboBaterias[s.indiceRobo] ?? 100;
    if (bateria <= 5 && s.modo !== 'carregando') s.modo = 'indo_base';

    if (s.modo === 'carregando') {
      s.x = base.x;
      s.y = base.y;
      bateria = Math.min(100, bateria + taxaCargaPorSeg() * dt);
      if (bateria >= 100) { s.modo = 'coletando'; s.alvoAtual = null; }
    } else if (agora >= (s.pausa || 0)) {
      const indo = s.modo === 'indo_base';
      if (!indo && !podeRoboMirar(s.alvoAtual) && agora - ultimoAlvoRoboMs >= 160) {
        ultimoAlvoRoboMs = agora;
        const prox = escolherAlvoMaisProximo(s.x, s.y, virusAtivos, null, false);
        s.alvoAtual = prox && podeRoboMirar(prox.item) ? prox.item : null;
      }
      const destino = indo ? base : s.alvoAtual && { x: s.alvoAtual.cx, y: s.alvoAtual.cy };
      if (destino) {
        const dx = destino.x - s.x;
        const dy = destino.y - s.y;
        const dist = Math.hypot(dx, dy);
        const passo = Math.min(dist, (indo ? 140 : velocidadeRoboEfetiva() * (turbo ? 1.6 : 1)) * dt);
        if (dist > 0) { s.x += (dx / dist) * passo; s.y += (dy / dist) * passo; }
        bateria = Math.max(0, bateria - taxaDescargaPorSeg() * dt);
        if (indo && dist <= 16) s.modo = 'carregando';
        else if (!indo) {
          virusAtivos.filter((v) => v.tipo === 'resistente' && Math.hypot(v.cx - s.x, v.cy - s.y) <= 26)
            .forEach((v) => acertarResistenteComRobo(v, agora));
          if (s.alvoAtual && s.alvoAtual.tipo === 'comum' && dist <= 18) {
            const v = s.alvoAtual;
            s.alvoAtual = null;
            eliminarVirus(v, 1, false, 'robo');
            venderDireto(1);
          }
          s.coletaTimerMs += dt * 1000;
          if (s.coletaTimerMs >= (turbo ? 200 : 400)) { s.coletaTimerMs = 0; aspirarComRobo(s); }
        }
      }
    }
    estado.roboBaterias[s.indiceRobo] = bateria;
    s.batSpan.textContent = `${s.modo === 'carregando' ? '⚡' : ''}${Math.round(bateria)}%`;
    s.node.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`;
  });

  if (hudSujo) sincronizarHUD();
  requestAnimationFrame(loopMovimento);
}

// --- PARTE 30: FLUXO DO TUTORIAL ---
function atualizarSaudacaoTutorial(nome) {
  TUTORIAL_PASSOS[0].texto = `Oi, ${obterNomeExibicao(nome)}! Seu objetivo é limpar a quarentena, célula por célula. Clique neste balão para continuar.`;
}

function registrarColetaTutorial(qtd) {
  if (!tutorialAtivo || TUTORIAL_PASSOS[tutorialIndice]?.tipo !== 'coletar_15') return;
  tutorialColetados += qtd;
  if (tutorialContadorEl) tutorialContadorEl.textContent = `Progresso: ${Math.min(TUTORIAL_PASSOS[tutorialIndice].meta, tutorialColetados)}/${TUTORIAL_PASSOS[tutorialIndice].meta}`;
  if (tutorialColetados >= TUTORIAL_PASSOS[tutorialIndice].meta) avancarPasso();
}

function avancarTutorial(tipo) {
  if (tutorialAtivo && TUTORIAL_PASSOS[tutorialIndice]?.tipo === tipo) avancarPasso();
}

function avancarPasso() {
  tutorialIndice += 1;
  if (tutorialIndice >= TUTORIAL_PASSOS.length) encerrarTutorial();
  else digitarPassoTutorial(tutorialIndice);
}

function digitarPassoTutorial(indice) {
  if (ehNomeDev()) return encerrarTutorial();
  const passo = TUTORIAL_PASSOS[indice];
  clearInterval(digitacaoTimer);
  clearTimeout(tutorialFimTimer);
  if (passo?.tipo === 'coletar_15') tutorialColetados = 0;
  tutorialBalaoWrap?.classList.remove('oculto');
  btnPularTutorial?.classList.remove('oculto');
  tutorialContadorEl?.classList.toggle('oculto', passo?.tipo !== 'coletar_15');
  if (tutorialContadorEl && passo?.tipo === 'coletar_15') tutorialContadorEl.textContent = `Progresso: 0/${passo.meta}`;
  if (tutorialTextoEl) tutorialTextoEl.textContent = '';
  let i = 0;
  const txt = passo?.texto || '';
  digitacaoTimer = setInterval(() => {
    if (tutorialTextoEl) tutorialTextoEl.textContent += txt[i] || '';
    i += 1;
    if (i >= txt.length) {
      clearInterval(digitacaoTimer);
      if (passo?.tipo === 'fim') tutorialFimTimer = setTimeout(encerrarTutorial, 3000);
    }
  }, VELOCIDADE_DIGITACAO_MS);
}

function encerrarTutorial() {
  tutorialAtivo = false;
  estado.tutorialConcluido = true;
  clearInterval(digitacaoTimer);
  clearTimeout(tutorialFimTimer);
  tutorialBackdrop?.classList.remove('ativo');
  [tutorialBalaoWrap, tutorialContadorEl, btnPularTutorial].forEach((n) => n?.classList.add('oculto'));
  salvarJogoSeguro();
}

// --- PARTE 31: EVENTOS GLOBAIS E DE ARENA ---
document.addEventListener('pointerdown', () => { garantirAudio(); iniciarMusica(); }, { once: true });

document.addEventListener('click', (e) => {
  const gatilho = e.target.closest('#gatilho-ascensao-fixo, #btn-abrir-renascimento, #btn-renascer, [data-abrir-ascensao]');
  if (!gatilho) return;
  e.preventDefault();
  e.stopPropagation();
  const { modal } = garantirModalRenascimento();
  atualizarPainelRenascimento();
  modal.classList.add('ativa');
}, true);

el.arenaVirus?.addEventListener('pointerdown', (e) => {
  const s = spritesAtivos.find((r) => r.node.contains(e.target));
  if (!s) return;
  const agora = performance.now();
  s.pausa = agora + 500;
  if (agora - (s.toque || 0) < 600) { s.turboAte = agora + 10000; s.pausa = 0; }
  s.toque = agora;
});

el.arenaVirus?.addEventListener('click', (e) => {
  if (modalPoderChunk15Aberto) return;
  const alvo = e.target.closest('.virus-alvo:not(.virus-vermelho)');
  const item = alvo && virusPorElemento.get(alvo);
  if (!item || item.morto) return;

  const eraRebelde = item.tipo === 'rebelde';
  if (!eraRebelde && inventarioEstaCheio() && !temPoderPermanente('venda')) return;

  if (!estado.speed?.inicio) {
    estado.speed = { ...(estado.speed || {}), inicio: Date.now() };
    salvarTimerPersistido(estado.speed);
  }

  if (item.tipo === 'resistente') {
    item.golpes = (item.golpes || 0) + 1;
    const valor = Math.ceil(multiplicadorEfetivo() * 3);
    estado.moedas += valor;
    mostrarFlutuanteGarra(item.cx, item.cy, `+${valor}`);
    if (item.golpes < 3) {
      e.stopPropagation();
      alvo.style.opacity = String(1 - item.golpes * 0.25);
      tocarEfeito('clique');
      sincronizarHUD();
      return;
    }
  }

  estado.totalCliques = (estado.totalCliques || 0) + 1;
  if (item.tipo === 'resistente' || item.tipo === 'rebelde') estado.totalVariaveis += 1;
  const extras = Math.max(0, coletaEfetiva() - 1);
  tocarEfeito('clique');
  eliminarVirus(item, 1, !eraRebelde, 'clique');

  if (eraRebelde) {
    const premio = Math.ceil(multiplicadorEfetivo() * 30);
    estado.moedas += premio;
    mostrarNumeroSubindo(arenaTamanho.width / 2, arenaTamanho.height / 2, `Rendido! +${premio}`);
  }
  if (temPoderPermanente('critico') && Math.random() < 0.2) {
    const bonus = Math.ceil(multiplicadorEfetivo() * 10);
    estado.moedas += bonus;
    mostrarNumeroSubindo(arenaTamanho.width / 2, 60, `Sorte grande! +${bonus}`);
  }

  for (let i = 0; i < extras; i++) {
    if (inventarioEstaCheio() && !temPoderPermanente('venda')) break;
    const prox = escolherAlvoMaisProximo(item.cx, item.cy, virusAtivos, null, true);
    if (!prox) break;
    eliminarVirus(prox.item, 0, false, 'garra');
    venderDireto(1);
  }
  registrarColetaTutorial(1 + extras);
  checarConquistas();
  sincronizarHUD();
});

// --- PARTE 32: EVENTOS DE UI, ÁUDIO, LIXEIRA, RESET E INICIAR ---
tutorialBalaoWrap?.addEventListener('click', () => {
  if (tutorialAtivo && TUTORIAL_PASSOS[tutorialIndice]?.tipo === 'info') avancarPasso();
});
btnPularTutorial?.addEventListener('click', encerrarTutorial);

el.btnAbrirEstatisticas?.addEventListener('click', () => { renderizarMapa(); abrirModal(el.modalEstatisticas); });
el.btnFecharEstatisticas?.addEventListener('click', () => fecharModal(el.modalEstatisticas));
el.btnAbrirSom?.addEventListener('click', () => abrirModal(el.modalSom));
el.btnFecharSom?.addEventListener('click', () => fecharModal(el.modalSom));
[el.modalEstatisticas, el.modalSom].forEach((m) => m?.addEventListener('click', (e) => { if (e.target === m) fecharModal(m); }));

const aplicarAudio = () => { garantirAudio(); iniciarMusica(); sincronizarHUD(); salvarJogoSeguro(); };
el.btnToggleMusica?.addEventListener('click', () => { estado.musicaAtiva = !estado.musicaAtiva; aplicarAudio(); });
el.btnMutar?.addEventListener('click', () => { estado.mutado = !estado.mutado; aplicarAudio(); });
el.controleVolume?.addEventListener('input', (e) => {
  estado.volume = numeroSeguro(e.target.value, 70, 0, 100);
  if (estado.volume > 0) estado.mutado = false;
  aplicarAudio();
});

el.abasBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    el.abasBtns.forEach((b) => b.classList.remove('ativa'));
    el.abasPaineis.forEach((p) => p.classList.remove('ativa'));
    btn.classList.add('ativa');
    document.getElementById(btn.dataset.aba)?.classList.add('ativa');
  });
});

el.btnLixeira?.addEventListener('click', () => {
  if (estado.inventario <= 0) return;
  if (estado.inventario >= estado.capacidadeInventario) estado.niveis.cheias = getNivel('cheias') + 1;
  venderDireto(estado.inventario);
  estado.inventario = 0;
  estado.totalVendas += 1;
  tocarEfeito('venda');
  checarConquistas();
  sincronizarHUD();
  salvarJogoSeguro();
});

el.seletorSala?.addEventListener('change', (e) => trocarParaSala(Number(e.target.value) || 0));

el.btnReiniciar?.addEventListener('click', () => {
  if (!window.confirm('Tem certeza que deseja reiniciar todo o progresso?')) return;
  const tinhaProgresso = Boolean(estado.totalCliques || estado.renascimentos);
  sobraObras = 0;
  segVermelho = 0;
  dormirBrincalhao();
  removerVirusVermelho();
  Object.assign(estado, estadoPadrao());
  sincronizarSalaComEstado();
  tempoJogadoMs = 0;
  resetarTimerPersistido();
  try {
    sessionStorage.setItem(TUTORIAL_RESET_KEY, '1');
    localStorage.removeItem(CHAVE_TEMPO);
    if (!tinhaProgresso) localStorage.removeItem(CHAVE_COFRE);
  } catch (_) {}
  salvarJogoSeguro();
  window.location.reload();
});

document.getElementById('btn-iniciar-jogo')?.addEventListener('click', () => {
  garantirAudio();
  iniciarMusica();
  tocarEfeito('poder');
  jogoIniciado = true;
  document.getElementById('tela-inicial')?.classList.add('oculta');
  assinaturaSalasCache = '';
  atualizarBannerJogador();
  renderizarSeletorSalasExposto();
  requestAnimationFrame(preencherArena);
  if (cofreSenha && !cofreSenha.lida) abrirCartaCofre();
  const nomeSalvo = obterNomeJogador();
  if (nomeSalvo) {
    aplicarStatusDevPorNome(nomeSalvo);
    atualizarSaudacaoTutorial(nomeSalvo);
    if (!estado.tutorialConcluido && !ehNomeDev(nomeSalvo)) {
      tutorialAtivo = true;
      tutorialIndice = 0;
      digitarPassoTutorial(0);
    }
    verificarGatilhoPoderChunk15();
    return;
  }
  abrirModalJogador((nome) => {
    atualizarSaudacaoTutorial(nome);
    if (ehNomeDev(nome)) {
      estado.tutorialConcluido = true;
      salvarJogoSeguro();
    } else if (!estado.tutorialConcluido) {
      tutorialAtivo = true;
      tutorialIndice = 0;
      digitarPassoTutorial(0);
    }
    verificarGatilhoPoderChunk15();
  });
});

// --- PARTE 33: CSS DINÂMICO E ELEMENTOS FLUTUANTES ---
const estiloBase = document.createElement('style');
estiloBase.textContent = `
  #arena-virus .virus-alvo.virus-resistente { background:#7c2d12 !important; border:2px solid #fb923c !important; color:#fed7aa !important; }
  #btn-abrir-salas.oculto, #seletor-salas-exposto.oculto, #novidade { display:none !important; }
  .bloqueado-chunk .item-loja-btn, .bloqueado-chunk .caixa-drone-sub { pointer-events:none; opacity:0.65; }
  .trancado { display:none !important; }
  .sem-asc { display:none !important; }
  .ferramenta-sprite.robo { will-change:transform;box-shadow:0 0 8px #38bdf8; }
 #base-carregamento-robo {
  position: absolute !important;
  box-sizing: border-box !important;
  width: auto !important;
  height: auto !important;
  min-width: 0 !important;
  max-width: 110px !important;
  max-height: 30px !important;
  padding: 3px 7px !important;
  border-radius: 7px !important;
  line-height: 1.1 !important;
  font: 600 11px/1.1 monospace !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
  #cutscene-ascensao { position:fixed;inset:0;z-index:2147483647;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(2,6,23,.96);color:#f8fafc;opacity:0;pointer-events:none;transition:opacity .25s ease; }
  #cutscene-ascensao.ativa { display:flex;opacity:1;pointer-events:auto; }
  #janela-ascensao-fixa, .janela-confirmacao-ascensao { position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;background:rgba(2,6,23,.85); }
  #janela-ascensao-fixa.ativa, .janela-confirmacao-ascensao.ativa { display:flex; }
`;
document.head.appendChild(estiloBase);

const relogioSpeedrun = criarElemento('div', [], '00:00:00.000');
relogioSpeedrun.style.cssText = 'position:fixed;right:14px;bottom:64px;z-index:99989;color:#22c55e;font:16px monospace;background:rgba(2,6,23,.8);padding:4px 8px;border-radius:8px;pointer-events:none;';
document.body.appendChild(relogioSpeedrun);

const avisoCheioTela = criarElemento('button', ['oculto'], '🗑️ Inventário cheio! Clique para vender');
avisoCheioTela.type = 'button';
avisoCheioTela.style.cssText = 'position:fixed;left:50%;bottom:52px;transform:translateX(-50%);z-index:99996;background:#991b1b;color:#fff;border:1px solid #fca5a5;border-radius:999px;padding:10px 18px;white-space:nowrap;';
avisoCheioTela.addEventListener('click', () => el.btnLixeira?.click());
document.body.appendChild(avisoCheioTela);

const incentivoEl = criarElemento('div');
incentivoEl.id = 'incentivo';
incentivoEl.style.cssText = 'position:fixed;left:50%;bottom:8px;transform:translateX(-50%);z-index:99997;padding:7px 16px;border-radius:999px;background:#065f46;color:#ecfdf5;font-size:13px;pointer-events:none;opacity:0;transition:opacity .4s;white-space:nowrap;';
document.body.appendChild(incentivoEl);

// --- PARTE 34: SALA SECRETA ---
let cliquesSalaSecreta = 0;
let proximaSalaSecreta = 0;
el.tituloSala?.addEventListener('click', () => {
  if (++cliquesSalaSecreta < 15) return;
  cliquesSalaSecreta = 0;
  if (Date.now() < proximaSalaSecreta) return;
  proximaSalaSecreta = Date.now() + 300000;
  let restante = 30;
  let ganhos = 0;
  const sala = criarElemento('div');
  sala.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:radial-gradient(circle,#422006,#0c0500);';
  const placar = criarElemento('div');
  placar.style.cssText = 'position:absolute;top:16px;width:100%;text-align:center;color:#fde047;font-size:18px;pointer-events:none;';
  sala.appendChild(placar);
  const atualizar = () => { placar.textContent = `Sala Secreta · ${restante}s · +${ganhos} moedas`; };
  const spawn = () => {
    const v = criarElemento('button', ['virus-alvo'], '☀');
    v.type = 'button';
    v.style.cssText = `left:${5 + Math.random() * 88}%;top:${10 + Math.random() * 82}%;background:#facc15;color:#422006;border-color:#fef08a;`;
    v.onclick = () => {
      const val = Math.max(1, Math.ceil(multiplicadorEfetivo() * 2));
      estado.moedas += val;
      ganhos += val;
      tocarEfeito('clique');
      v.remove();
      spawn();
      atualizar();
    };
    sala.appendChild(v);
  };
  for (let i = 0; i < 40; i++) spawn();
  atualizar();
  document.body.appendChild(sala);
  const iv = setInterval(() => {
    restante -= 1;
    atualizar();
    if (restante > 0) return;
    clearInterval(iv);
    sala.remove();
    sincronizarHUD();
    salvarJogoSeguro();
  }, 1000);
});

// --- PARTE 35: VÍRUS BRINCALHÃO E VISIBILIDADE ---
let ultimoCliqueBrincalhao = Date.now();
let ultimoMouseBrincalhao = 0;
let brincalhaoVivo = null;
const dormirBrincalhao = () => {
  if (!brincalhaoVivo) return;
  try { brincalhaoVivo.danca.cancel(); } catch (_) {}
  if (brincalhaoVivo.item?.el?.isConnected) {
    brincalhaoVivo.item.el.textContent = brincalhaoVivo.icone;
  }
  brincalhaoVivo = null;
};
document.addEventListener('pointermove', () => {
  ultimoMouseBrincalhao = Date.now();
  try { brincalhaoVivo?.danca?.pause(); } catch (_) {}
});
document.addEventListener('click', (e) => {
  ultimoCliqueBrincalhao = Date.now();
  if (!brincalhaoVivo) return;
  if (e.target === brincalhaoVivo.item?.el) {
    const premio = Math.ceil(multiplicadorEfetivo() * 50);
    estado.moedas += premio;
    estado.niveis.brincalhao = getNivel('brincalhao') + 1;
  }
  dormirBrincalhao();
}, true);

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    saiuEmMs = Date.now();
    salvarJogoSeguro();
    return;
  }
  const seg = saiuEmMs ? (Date.now() - saiuEmMs) / 1000 : 0;
  saiuEmMs = 0;
  if (Number.isFinite(Number(estado.speed?.inicio)) && !estado.speed.fim && seg > 0) {
    estado.speed.inicio += seg * 1000;
  }
  if (jogoIniciado && seg >= 30) {
    const extra = Math.floor(Math.min(28800, seg) * rendaObrasPorSeg() * 0.5);
    if (extra > 0) {
      estado.moedas += extra;
      avisoOffline(extra);
      sincronizarHUD();
    }
  }
});

window.addEventListener('pagehide', salvarJogoSeguro);

// --- PARTE 36: BOOT INICIAL ---
carregarJogo();
carregarCofreSenha();
aplicarStatusDevPorNome();
aplicarGanhosOffline();
garantirSeletorSalasExposto();
garantirSalasNoSelect();
configurarPainelAdm();
configurarPerfil();
garantirToastConquista();
garantirModalRenascimento();
garantirConfirmacaoRenascimento();
garantirCutsceneAscensao();
renderizarLoja(true);
sincronizarHUD();
salvarJogoSeguro();
requestAnimationFrame(preencherArena);
requestAnimationFrame(loopMovimento);

if (estado.speed?.zerou) {
  const btnSpeed = criarElemento('button', [], '⏱️ Speedrun');
  btnSpeed.onclick = () => {
    if (!confirm('O Speedrun começa do zero e apaga o progresso atual. Continuar?')) return;
    const novo = { zerou: true, modo: true, recorde: estado.speed.recorde };
    Object.assign(estado, estadoPadrao(), { speed: novo, tutorialConcluido: true });
    salvarTimerPersistido(novo);
    sincronizarSalaComEstado();
    salvarJogoSeguro();
    location.reload();
  };
  document.getElementById('tela-inicial')?.appendChild(btnSpeed);
}

// --- PARTE 37: INTERVALO DE 1s (TEMPO, VERMELHO, OBRAS, HUD) ---
setInterval(() => {
  const agora = Date.now();
  if (jogoIniciado && !document.hidden) {
    tempoJogadoMs += Math.min(2000, agora - ultimoTickTempo);
    tentarSpawnarVirusVermelho();
    sobraObras += rendaObrasPorSeg();
    estado.moedas += Math.floor(sobraObras);
    sobraObras %= 1;
    checarConquistas();
    sincronizarHUD();
    avisoCheioTela.classList.toggle('oculto', !inventarioEstaCheio() || temPoderPermanente('venda'));
  }
  ultimoTickTempo = agora;
}, 1000);

// --- PARTE 38: INTERVALO DE 10s (JUROS COMPOSTOS) ---
setInterval(() => {
  if (temPoderPermanente('juros') && !document.hidden) {
    estado.moedas += Math.min(500, Math.floor(estado.moedas * 0.01));
  }
}, 10000);

// --- PARTE 39: INTERVALO DO RELÓGIO DE SPEEDRUN ---
setInterval(() => {
  const s = estado.speed || {};
  const inicio = Number(s.inicio);
  if (!Number.isFinite(inicio) || inicio <= 0) {
    relogioSpeedrun.textContent = '00:00:00.000';
    return;
  }
  const fim = Number(s.fim);
  const ms = Math.max(0, Number.isFinite(fim) && fim > 0 ? fim : (Date.now() - inicio));
  const n = (v, t = 2) => String(Math.floor(v)).padStart(t, '0');
  relogioSpeedrun.textContent = `${n(ms / 3600000)}:${n((ms / 60000) % 60)}:${n((ms / 1000) % 60)}.${n(ms % 1000, 3)}`;
  if (!s.fim && progressoGlobalPct() >= 100) {
    s.fim = Date.now() - inicio;
    s.zerou = true;
    if (s.modo) s.recorde = Math.min(s.recorde || Infinity, s.fim);
    salvarTimerPersistido(s);
    salvarJogoSeguro();
  }
}, 47);

// --- PARTE 40: INTERVALO DO VÍRUS BRINCALHÃO ---
setInterval(() => {
  if (!jogoIniciado || tutorialAtivo || document.hidden) {
    ultimoCliqueBrincalhao = Date.now();
    return dormirBrincalhao();
  }
  if (brincalhaoVivo && !brincalhaoVivo.item?.el?.isConnected) brincalhaoVivo = null;
  if (!brincalhaoVivo && Date.now() - ultimoCliqueBrincalhao >= 25000) {
    const comuns = virusAtivos.filter((v) => !v.morto && v.tipo === 'comum');
    if (comuns.length) {
      const item = comuns[Math.floor(Math.random() * comuns.length)];
      const icone = item.el.textContent;
      item.el.textContent = '👀';
      const danca = item.el.animate([
        { transform: 'translate(0, 0) rotate(0deg)' },
        { transform: 'translate(14px, -10px) rotate(25deg) scale(1.3)' },
        { transform: 'translate(-14px, 0) rotate(-25deg) scale(1.3)' },
        { transform: 'translate(0, 0) rotate(0deg)' }
      ], { duration: 1200, iterations: Infinity });
      brincalhaoVivo = { item, icone, danca };
    }
  } else if (brincalhaoVivo && Date.now() - ultimoMouseBrincalhao > 1500) {
    try { brincalhaoVivo.danca.play(); } catch (_) {}
  }
}, 500);

// --- PARTE 41: AUTO-SAVE PERIÓDICO ---
setInterval(salvarJogoSeguro, 5000);

// Libera a aba de construções e o painel imediatamente para teste
document.querySelectorAll('[data-aba="aba-super-poderes"], #aba-super-poderes').forEach((n) => {
  n.classList.remove('trancado');
});

// Explicação reutilizável para vírus novo (resistente / rebelde)
function mostrarExplicacaoVirus(titulo, texto) {
  if (document.getElementById('modal-explicacao-virus')) return;
  const fundo = criarElemento('div');
  fundo.id = 'modal-explicacao-virus';
  fundo.style.cssText = 'position:fixed;inset:0;z-index:2147483646;display:flex;align-items:flex-end;justify-content:center;padding:24px;background:rgba(2,6,23,.45);';
  const caixa = criarElemento('div', ['tutorial-balao']);
  caixa.style.maxWidth = '440px';
  const ok = criarElemento('button', [], 'Entendi');
  ok.type = 'button';
  ok.onclick = () => fundo.remove();
  caixa.append(criarElemento('strong', [], titulo), criarElemento('p', [], texto), ok);
  fundo.appendChild(caixa);
  document.body.appendChild(fundo);
}

// ===== RESTAURAÇÃO =====
(function () {
  // ----- Avisos (somem sozinhos) -----
  const pilha = criarElemento('div');
  pilha.style.cssText = 'position:fixed; left:14px; bottom:60px; z-index:99995; display:flex; flex-direction:column; gap:8px; max-width:min(380px,90vw); pointer-events:none;';
  document.body.appendChild(pilha);
  mostrarBalaoMarco = (msg) => {
    const a = criarElemento('div', ['tutorial-balao'], msg);
    pilha.appendChild(a);
    setTimeout(() => a.remove(), Math.max(5000, msg.length * 60));
  };

  // ----- Centrífuga sai (devolve as moedas) -----
  const pos = ITENS_LOJA.findIndex((i) => i.id === 'centrifuga');
  if (pos >= 0) {
    for (let n = 0; n < getNivel('centrifuga'); n++) estado.moedas += getCustoConfig(ITENS_LOJA[pos], n);
    ITENS_LOJA.splice(pos, 1);
  }
  delete estado.niveis.centrifuga;

  // ----- Construções: uma a cada 3 chunks, preço da tabela -----
  renderizarConstrucoes = function () {
    const aba = document.getElementById('aba-super-poderes');
    aba.replaceChildren(...OBRAS.map(([id, nome, base, renda], i) => {
      const req = 1 + i * 3;
      const aberta = maiorChunkAlcanco() >= req;
      const qtd = getNivel(`obra_${id}`);
      const preco = Math.floor(base * Math.pow(1.15, qtd));
      const pode = aberta && estado.moedas >= preco;
      const caixa = criarElemento('div', ['item-loja-bloqueado-wrap']);
      if (!aberta) {
        caixa.classList.add('bloqueado-chunk');
        caixa.appendChild(criarBloqueioChunk(req + 1));
      }
      caixa.appendChild(criarBotaoLoja({
        titulo: nome, status: `x${qtd}`, desc: `Rende ${String(renda).replace('.', ',')} moeda(s)/s.`,
        custoTexto: `${preco} moedas`, custoOk: pode, disabled: !pode,
        onClick: () => comprar(preco, () => { estado.niveis[`obra_${id}`] = qtd + 1; })
      }));
      return caixa;
    }));
  };

  // ----- Poderes por sala e por renascimento -----
  verificarGatilhoPoderChunk15 = () => {};
  fecharModalPoderChunk15();
  estado.poderesPermanentes = [];
  const OP = { mao: 'Mão Gigante: clique puxa +10', frota: 'Frota: sempre 3 robôs',
    garfo: 'Robôs Famintos: +8 por vez', turbo: 'Robôs 3x mais rápidos',
    energia: 'Bateria infinita', atalho: 'Chunks com 40% menos vírus' };
  const SALA = { dedo: 'Dedo Ágil: clique puxa +2', motor: 'Robôs 50% mais rápidos',
    pinca: 'Robôs coletam +2', pilha: 'Bateria dura o dobro', filtro: 'Chunks com 10% menos vírus' };
  if (!estado.poderes) estado.poderes = [];
  if (!estado.poderesSala) estado.poderesSala = [];
  const op = (id) => estado.poderes.includes(id);
  const s = (id) => estado.poderesSala.includes(id);
  const coleta = coletaEfetiva;
  coletaEfetiva = () => coleta() + (op('mao') ? 10 : 0) + (s('dedo') ? 2 : 0);
  const vel = velocidadeRoboEfetiva;
  velocidadeRoboEfetiva = () => vel() * (op('turbo') ? 3 : 1) * (s('motor') ? 1.5 : 1);
  const lote = eficienciaRoboLote;
  eficienciaRoboLote = () => lote() + (op('garfo') ? 8 : 0) + (s('pinca') ? 2 : 0);
  const gasto = taxaDescargaPorSeg;
  taxaDescargaPorSeg = () => (op('energia') ? 0 : gasto() * (s('pilha') ? 0.5 : 1));
  const tamanho = virusDoChunk;
  virusDoChunk = () => Math.ceil(tamanho() * (op('atalho') ? 0.6 : 1) * (s('filtro') ? 0.9 : 1));

  const janela = criarElemento('div');
  janela.style.cssText = 'position:fixed; inset:0; z-index:2147483645; display:none; flex-direction:column; align-items:center; justify-content:center; gap:12px; background:rgba(2,6,23,.92);';
  document.body.appendChild(janela);
  function oferecer(lista, feitos) {
    const livres = Object.keys(lista).filter((id) => !feitos.includes(id));
    if (!livres.length) return;
    janela.replaceChildren(criarElemento('h2', [], 'Escolha um poder permanente'));
    livres.sort(() => Math.random() - 0.5).slice(0, 3).forEach((id) => {
      const b = criarElemento('button', [], lista[id]);
      b.style.cssText = 'width:min(440px,90vw); padding:16px;';
      b.onclick = () => {
        feitos.push(id);
        janela.style.display = 'none';
        VIRUS_POR_CHUNK = virusDoChunk();
        estado.eliminadosChunk = Math.min(estado.eliminadosChunk, VIRUS_POR_CHUNK - 1);
        preencherArena();
        sincronizarHUD();
        salvarJogoSeguro();
      };
      janela.appendChild(b);
    });
    janela.style.display = 'flex';
  }

  // ----- Robôs: alvo mais distante, turbo e bateria em área vazia -----
  escolherAlvoMaisProximo = (x, y, alvos, excluir, apenasComuns) => {
    let melhor = null;
    let ref = apenasComuns ? Infinity : -1;
    alvos.forEach((v) => {
      if (v === excluir || !(apenasComuns ? v.tipo === 'comum' : podeRoboMirar(v))) return;
      const d = (v.cx - x) ** 2 + (v.cy - y) ** 2;
      if (apenasComuns ? d < ref : d > ref) { ref = d; melhor = v; }
    });
    return melhor ? { item: melhor } : null;
  };
  const loop = loopMovimento;
  loopMovimento = function (agora) {
    const antes = [...estado.roboBaterias];
    loop(agora);
    spritesAtivos.forEach((r) => {
      const i = r.indiceRobo;
      const gastou = antes[i] - estado.roboBaterias[i];
      const perto = virusAtivos.some((v) => Math.abs(v.cx - r.x) < 40 && Math.abs(v.cy - r.y) < 40);
      if (gastou > 0 && !perto) estado.roboBaterias[i] += gastou * 0.6;
    });
  };

  // ----- Carta completa -----
  abrirCartaCofre = function () {
    const textos = [
      'Em 2010, um homem comprou 1 milhão de bitcoins, salvou a senha da carteira num pendrive e o trancou num armário para emergências. Anos depois, quando finalmente precisou do dinheiro, não lembrava mais a senha — e, ao plugar o drive, descobriu que a memória havia sido corrompida por 1 milhão de vírus, um para cada moeda.',
      'O sistema dividiu a chave em 10 dígitos trancados dentro de 10 câmaras virtuais (salas). Para recuperar o acesso sem queimar o arquivo, ele precisava varrer cada sala por completo, eliminando a infecção lote a lote até revelar o dígito seguinte — uma corrida de limpeza digital contra o próprio esquecimento.'
    ];
    const fundo = criarElemento('div');
    fundo.style.cssText = 'position:fixed; inset:0; z-index:2147483647; display:flex; align-items:center; justify-content:center; padding:16px; background:rgba(2,6,23,.96);';
    const carta = criarElemento('div');
    carta.style.cssText = 'max-width:520px; max-height:90vh; overflow-y:auto; padding:28px; background:#f5ecd7; color:#3b2f1e; font:16px/1.6 Georgia,serif;';
    const ok = criarElemento('button', [], 'Continuar');
    ok.onclick = () => {
      cofreSenha.lida = true;
      localStorage.setItem(CHAVE_COFRE, JSON.stringify(cofreSenha));
      fundo.remove();
    };
    carta.append(...textos.map((t) => criarElemento('p', [], t)), ok);
    fundo.appendChild(carta);
    document.body.appendChild(fundo);
  };
  if (painelCofreEl) painelCofreEl.onclick = abrirCartaCofre;

  // ----- Novidades, incentivos e poderes -----
  const NOVIDADES = [[2, 'Perfil: seu nível e conquistas ficam no card do canto.'],
    [3, 'Equipamentos: robôs coletam sozinhos. Dê 2 cliques neles para o turbo.'],
    [5, 'Vírus laranja: precisa de 3 cliques e paga moedas.'],
    [6, 'Construções: geram moedas sozinhas.'],
    [10, 'Salas: cada uma paga mais que a anterior.'],
    [15, 'Ascensão: libera junto com a Sala 3.']];
  const primeira = !estado.niveis.explicados;
  if (primeira) estado.niveis.explicados = NOVIDADES.filter(([c]) => maiorChunkAlcanco() + 1 >= c).map(([c]) => c);
  const marcas = new Set();
  const hud = sincronizarHUD;
  sincronizarHUD = function () {
    if (!estado.totalCliques && !estado.renascimentos) { estado.poderes.length = 0; estado.poderesSala.length = 0; }
    if (op('frota')) estado.niveis.robo = 3;
    const digitos = cofreSenha.abertos.length;
    hud();
    if (!jogoIniciado || tutorialAtivo) return;
    if (cofreSenha.abertos.length > digitos) mostrarBalaoMarco('Novo dígito da senha revelado!');
    NOVIDADES.forEach(([c, msg]) => {
      if (maiorChunkAlcanco() + 1 < c || estado.niveis.explicados.includes(c)) return;
      estado.niveis.explicados.push(c);
      mostrarBalaoMarco(msg);
    });
    const pct = (estado.eliminadosChunk / VIRUS_POR_CHUNK) * 100;
    const marca = pct >= 75 ? 75 : pct >= 25 ? 25 : 0;
    const chave = `${estado.salaAtual}-${estado.chunkAtual}-${marca}`;
    if (marca && !marcas.has(chave)) {
      marcas.add(chave);
      mostrarBalaoMarco(`Parabéns! Você concluiu ${marca}% do chunk, continue assim!`);
    }
    if (janela.style.display !== 'none') return;
    const salas = NOMES_SALAS.filter((_, i) => salaDesbloqueada(i)).length;
    if (estado.renascimentos > estado.poderes.length) oferecer(OP, estado.poderes);
    else if (salas - 1 > estado.poderesSala.length) oferecer(SALA, estado.poderesSala);
  };

  // ----- Lixeira faminta, Natal e detalhes -----
  let vazios = 0;
  el.btnLixeira.addEventListener('click', () => {
    if (estado.inventario > 0) { vazios = 0; return; }
    if (++vazios % 10 === 0) mostrarBalaoMarco('A lixeira reclama: "Estou com fome! Cadê os vírus?"');
  }, true);
  const css = document.createElement('style');
  css.textContent = '.ferramenta-sprite.robo { pointer-events:auto; cursor:pointer; } ' +
    '.aba-painel > .bloqueado-chunk ~ .bloqueado-chunk { display:none; }';
  const hoje = new Date();
  if (hoje.getMonth() === 11 && hoje.getDate() === 25) {
    css.textContent += '#arena-virus .virus-alvo::before { content:"🎅"; position:absolute; top:-9px; font-size:11px; }';
  }
  document.head.appendChild(css);

  // O relógio não conta o tempo com o jogo fechado
  if (estado.speed?.inicio && !estado.speed.fim && estado.ultimoAcesso) {
    estado.speed.inicio += Date.now() - estado.ultimoAcesso;
  }

  VIRUS_POR_CHUNK = virusDoChunk();
  estado.eliminadosChunk = Math.min(estado.eliminadosChunk, VIRUS_POR_CHUNK - 1);
  renderizarLoja(true);
  sincronizarHUD();
  salvarJogoSeguro();
})();

// ===== NOVA CARTA =====
(function () {
  const TEXTOS = [
    'Em 2010, um homem comprou 1 milhão de bitcoins, salvou a senha da carteira num pendrive e o trancou num armário para emergências. Anos depois, quando finalmente precisou do dinheiro, não lembrava mais a senha — e, ao plugar o drive, descobriu que a memória havia sido corrompida por 1 milhão de vírus, um para cada moeda.',
    'O sistema dividiu a chave em 10 dígitos trancados dentro de 10 câmaras virtuais (salas). Para recuperar o acesso sem queimar o arquivo, ele precisava varrer cada sala por completo, eliminando a infecção lote a lote até revelar o dígito seguinte — uma corrida de limpeza digital contra o próprio esquecimento.'
  ];

  const css = document.createElement('style');
  css.textContent = `
    .carta-fundo { position:fixed; inset:0; z-index:2147483647; display:grid; place-items:center; padding:16px;
      background:radial-gradient(circle,#0b2a1a,#020604 70%); }
    .carta { width:min(560px,100%); max-height:92vh; overflow-y:auto; border:1px solid #22c55e; border-radius:12px;
      background:#03110a; color:#bbf7d0; font:14px/1.7 monospace; box-shadow:0 0 40px rgba(34,197,94,.3); }
    .carta-topo { padding:12px 20px; background:#22c55e; color:#03110a; font-weight:700; letter-spacing:2px; }
    .carta-corpo { padding:8px 24px 24px; }
    .carta-digitos { display:flex; flex-wrap:wrap; justify-content:center; gap:6px; margin:18px 0; }
    .carta-digitos span { width:32px; height:40px; display:grid; place-items:center; border:1px solid #166534;
      border-radius:6px; font-size:20px; color:#fbbf24; }
    .carta button { display:block; margin:0 auto; padding:10px 28px; border-color:#22c55e; color:#bbf7d0; }
  `;
  document.head.appendChild(css);

  abrirCartaCofre = function () {
    if (document.querySelector('.carta-fundo')) return;
    const fundo = criarElemento('div', ['carta-fundo']);
    const carta = criarElemento('div', ['carta']);
    const corpo = criarElemento('div', ['carta-corpo']);
    const digitos = criarElemento('div', ['carta-digitos']);
    cofreSenha.senha.forEach((d, i) => {
      digitos.appendChild(criarElemento('span', [], cofreSenha.abertos.includes(i) ? String(d) : '🔒'));
    });
    const ok = criarElemento('button', [], 'Iniciar recuperação');
    ok.type = 'button';
    ok.onclick = () => {
      cofreSenha.lida = true;
      localStorage.setItem(CHAVE_COFRE, JSON.stringify(cofreSenha));
      fundo.remove();
    };
    corpo.append(...TEXTOS.map((t) => criarElemento('p', [], t)), digitos, ok);
    carta.append(criarElemento('div', ['carta-topo'], '💾 PENDRIVE CORROMPIDO · 2010'), corpo);
    fundo.appendChild(carta);
    document.body.appendChild(fundo);
  };

  if (painelCofreEl) painelCofreEl.onclick = abrirCartaCofre;
})();

// ===== NOME, TUTORIAL E EXPLICAÇÕES =====
(function () {
  const CHAVE = 'virus_desert_2_explicacoes';

  // ----- Save novo: sempre pergunta o nome (dev pula o tutorial) -----
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#btn-iniciar-jogo')) return;
    if (estado.totalCliques || estado.renascimentos || estado.tutorialConcluido) return;
    localStorage.removeItem(NOME_JOGADOR_KEY);
    localStorage.removeItem(CHAVE);
  }, true);

  // ----- Tutorial sem travar -----
  Object.assign(TUTORIAL_PASSOS[2], { meta: 20, texto: 'Sua vez, sem pressa: clique em 20 vírus.' });
  const digitar = digitarPassoTutorial;
  digitarPassoTutorial = function (i) {
    if (TUTORIAL_PASSOS[i]?.tipo === 'compra' && estado.moedas < 80) {
      estado.moedas = 80; // ajuda para a primeira Mochila
      sincronizarHUD();
    }
    digitar(i);
  };

  // ----- Explicações: [id, quando aparece, texto] -----
  const chunk = () => maiorChunkAlcanco() + 1;
  const LISTA = [
    ['construcoes', () => chunk() >= 2, 'Construções liberadas! Elas geram moedas sozinhas a cada segundo, até com o jogo fechado.'],
    ['perfil', () => chunk() >= 2, 'Seu perfil: clique no card do canto para ver nível e conquistas.'],
    ['robo', () => chunk() >= 3, 'Equipamentos liberados! O robô coleta vírus sozinho e volta à base para recarregar.'],
    ['turbo', () => getNivel('robo') >= 1, 'Dica: dê 2 cliques no robô para ele ficar turbinado por 10 segundos.'],
    ['laranja', () => el.arenaVirus.querySelector('.virus-resistente'), 'Vírus laranja: é resistente, precisa de 3 cliques e paga moedas em cada um.'],
    ['rebelde', () => virusAtivos[0]?.tipo === 'rebelde', 'O último vírus levantou a bandeira! Só o seu clique o pega, e ele dá um prêmio.'],
    ['salas', () => chunk() >= 10, 'Salas: ao chegar ao chunk 15 a próxima abre. Ela paga mais, e a sala completa revela um dígito da senha.'],
    ['ascensao', () => salaDesbloqueada(2), 'Ascensão liberada: recomece com um multiplicador permanente e um poder forte.'],
    ['cheio', () => inventarioEstaCheio(), 'Inventário cheio! Venda na lixeira. A Mochila aumenta o espaço.']
  ];

  let ocupado = false;
  setInterval(() => {
    if (ocupado || !jogoIniciado || tutorialAtivo || document.hidden) return;
    if (document.querySelector('.carta-fundo')) return;
    const vistos = JSON.parse(localStorage.getItem(CHAVE) || '[]');
    const item = LISTA.find(([id, quando]) => !vistos.includes(id) && quando());
    if (!item) return;
    localStorage.setItem(CHAVE, JSON.stringify([...vistos, item[0]]));
    ocupado = true;
    mostrarBalaoMarco(item[2]);
    setTimeout(() => { ocupado = false; }, Math.max(5000, item[2].length * 60) + 800);
  }, 1000);

  // ----- Aviso do vírus vermelho também some sozinho -----
  setInterval(() => {
    document.querySelectorAll('.tutorial-balao button').forEach((b) => {
      if (b.textContent !== 'Entendi' || b.dataset.auto) return;
      b.dataset.auto = '1';
      setTimeout(() => { if (b.isConnected) b.click(); }, 9000);
    });
  }, 500);

  // ----- Aba Construções e correção de erro ao renascer -----
  const aba = document.querySelector('[data-aba="aba-super-poderes"]');
  aba.textContent = 'Construções';
  const hud = sincronizarHUD;
  sincronizarHUD = function () {
    estado.niveis.explicados = [2, 3, 5, 6, 10, 15]; // desliga os avisos antigos
    hud();
    aba.classList.toggle('trancado', maiorChunkAlcanco() < 1);
  };
  sincronizarHUD();
})();

// ===== ABA CONSTRUÇÕES DESDE O CHUNK 2 =====
(function () {
  const aba = document.querySelector('[data-aba="aba-super-poderes"]');
  const hud = sincronizarHUD;
  sincronizarHUD = function () {
    hud();
    aba.textContent = 'Construções';
    aba.classList.toggle('trancado', maiorChunkAlcanco() < 1);
  };
  sincronizarHUD();
})();

// ===== PAINEL DE MOEDAS =====
(function () {
  const painel = document.getElementById('badge-moedas-fixo');
  const porSegundo = criarElemento('div');
  porSegundo.style.cssText = 'font-size:11px; color:#4ade80;';
  el.hudMoedas.after(porSegundo);

  const css = document.createElement('style');
  css.textContent = '#badge-moedas-fixo small { display:none; } ' +
    '#badge-moedas-fixo:hover small { display:block; }';
  document.head.appendChild(css);

  const hud = sincronizarHUD;
  sincronizarHUD = function () {
    hud();
    porSegundo.textContent = `+${String(rendaObrasPorSeg()).replace('.', ',')} moedas/s`;
  };
  painel.title = 'Passe o mouse para ver o multiplicador';
  sincronizarHUD();
})();

// ===== ALGORITMOS DOS ROBÔS E ABA UPGRADES =====
(function () {
  // ----- Robô 0: mais distante | 1: mais próximo | 2: aleatório -----
  const loopBase = loopMovimento;
  loopMovimento = function (agora) {
    spritesAtivos.forEach((s) => {
      if (s.modo !== 'coletando' || podeRoboMirar(s.alvoAtual)) return;
      const alvos = virusAtivos.filter(podeRoboMirar);
      const d = (v) => (v.cx - s.x) ** 2 + (v.cy - s.y) ** 2;
      if (!alvos.length) s.alvoAtual = null;
      else if (s.indiceRobo === 0) s.alvoAtual = alvos.reduce((a, b) => (d(b) > d(a) ? b : a));
      else if (s.indiceRobo === 1) s.alvoAtual = alvos.reduce((a, b) => (d(b) < d(a) ? b : a));
      else s.alvoAtual = alvos[Math.floor(Math.random() * alvos.length)];
    });
    loopBase(agora);
  };

  // ----- Dados: [cliques, custo] | extras = nível -----
  const CURSOR = [[1000, 10000], [5000, 100000], [15000, 500000], [40000, 2000000]];
  const MARCOS = [[25, 50], [50, 200], [100, 2000]]; // [quantidade, custo = base x fator]
  const marcos = (id) => Math.min(MARCOS.length, estado.upgrades.obras[id] || 0);
  const extraRenda = () => OBRAS.reduce((s, [id, , , r]) =>
    s + getNivel(`obra_${id}`) * r * (2 ** marcos(id) - 1), 0) * (estado.multRenascimento || 1);

  // ----- Cursor de Ouro: só em clique num vírus comum -----
  let clicouComum = false;
  el.arenaVirus.addEventListener('click', (e) => {
    const alvo = e.target.closest('.virus-alvo');
    clicouComum = virusPorElemento.get(alvo)?.tipo === 'comum';
  }, true);
  const coleta = coletaEfetiva;
  coletaEfetiva = () => coleta() + (clicouComum ? estado.upgrades.cursor : 0);

  // ----- Renda dobrada por construção -----
  const renda = rendaObrasPorSeg;
  rendaObrasPorSeg = () => Math.round((renda() + extraRenda()) * 10) / 10;
  const obras = renderizarConstrucoes;
  renderizarConstrucoes = function () {
    obras();
    const caixas = document.getElementById('aba-super-poderes').children;
    OBRAS.forEach(([id], i) => {
      const status = caixas[i]?.querySelector('.item-loja-status');
      if (status && marcos(id)) status.textContent += ` · renda ${2 ** marcos(id)}x`;
    });
  };

  // ----- Aba -----
  const botao = criarElemento('button', ['aba-btn'], 'Upgrades');
  botao.type = 'button';
  const painel = criarElemento('div', ['aba-painel']);
  painel.id = 'aba-upgrades';
  document.getElementById('abas-loja').appendChild(botao);
  document.getElementById('conteudo-loja').appendChild(painel);
  document.getElementById('abas-loja').style.gridTemplateColumns = 'repeat(4, 1fr)';
  el.abasBtns.forEach((b) => b.addEventListener('click', () => {
    botao.classList.remove('ativa');
    painel.classList.remove('ativa');
  }));
  botao.onclick = () => {
    document.querySelectorAll('.aba-btn, .aba-painel').forEach((n) => n.classList.remove('ativa'));
    botao.classList.add('ativa');
    painel.classList.add('ativa');
  };

  let assinatura = '';
  function desenhar() {
    const u = estado.upgrades;
    const lista = [];
    const add = (chave, liberado, comprado, proximo, nome, desc, custo, efeito) => {
      if ((liberado || comprado) && !u.vistos.includes(chave)) u.vistos.push(chave);
      if (u.vistos.includes(chave) || comprado) lista.push({ comprado, proximo, nome, desc, custo, efeito });
    };
    CURSOR.forEach(([cliques, custo], i) => add(`cursor${i}`, estado.totalCliques >= cliques,
      u.cursor > i, u.cursor === i, `Cursor de Ouro Nv.${i + 1}`,
      `Clique em vírus comum pega +${i + 1} próximo(s).`, custo, () => { u.cursor = i + 1; }));
    OBRAS.forEach(([id, nome, base]) => MARCOS.forEach(([meta, fator], i) =>
      add(`${id}${i}`, getNivel(`obra_${id}`) >= meta, marcos(id) > i, marcos(id) === i,
        `${nome}: marco ${meta}`, 'Dobra a renda desta construção.', base * fator,
        () => { u.obras[id] = i + 1; })));

    const nova = lista.map((q) => `${q.nome}${q.comprado}${q.proximo}${estado.moedas >= q.custo}`).join();
    if (nova === assinatura && painel.childElementCount) return;
    assinatura = nova;
    painel.replaceChildren(...lista.map((q) => {
      const pode = !q.comprado && q.proximo && estado.moedas >= q.custo;
      return criarBotaoLoja({
        titulo: q.nome, status: q.comprado ? 'Comprado' : '', desc: q.desc,
        custoTexto: q.comprado ? 'COMPRADO' : `${q.custo} moedas`,
        custoOk: q.comprado || pode, disabled: !pode,
        onClick: () => comprar(q.custo, q.efeito)
      });
    }));
    if (!lista.length) painel.textContent = 'Nenhum upgrade desbloqueado ainda.';
  }

  const hud = sincronizarHUD;
  sincronizarHUD = function () { hud(); desenhar(); };

  // Ganho offline do carregamento: soma a parte dos upgrades
  const fora = estado.ultimoAcesso ? Math.min(7200, (Date.now() - estado.ultimoAcesso) / 1000) : 0;
  if (fora >= 60) estado.moedas += Math.floor(fora * extraRenda() * 0.5);

  renderizarConstrucoes();
  sincronizarHUD();
  salvarJogoSeguro();
})();

// ===== REINICIAR DE VERDADE E SAUDAÇÃO DEV =====
(function () {
  // Apaga tudo do jogo antes de recarregar
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#btn-reiniciar')) return;
    e.preventDefault();
    e.stopImmediatePropagation(); // ignora os reinícios antigos
    if (!window.confirm('Apagar todo o progresso e começar um save novo?')) return;
    Object.keys(localStorage)
      .filter((chave) => chave.startsWith('virus_'))
      .forEach((chave) => localStorage.removeItem(chave));
    sessionStorage.clear();
    Storage.prototype.setItem = () => {}; // impede o auto-save de regravar o antigo
    window.location.reload();
  }, true);

  // Saudação de dev, uma vez por abertura do jogo
  const espera = setInterval(() => {
    if (!jogoIniciado || !ehNomeDev()) return;
    const nomeAberto = document.getElementById('modal-jogador')?.getAttribute('aria-hidden') === 'false';
    if (nomeAberto || document.querySelector('.carta-fundo')) return;
    clearInterval(espera);
    admDesbloqueado = true;
    mostrarBalaoMarco(`Acesso DEV liberado! Bem-vindo de volta, ${obterNomeExibicao()}. Painel ADM sem senha.`);
  }, 500);
})();

// ===== SAVE NOVO COMEÇA ZERADO =====
(function () {
  const saveNovo = () => !estado.renascimentos && !estado.chunkAtual && !estado.eliminadosChunk &&
    estado.progressoSalas.every((s) => !s.chunkAtual && !s.eliminadosChunk);

  function limpar() {
    if (!saveNovo()) return;
    Object.keys(estado.niveis)
      .filter((chave) => chave.startsWith('obra_'))
      .forEach((chave) => delete estado.niveis[chave]);
    estado.moedas = 0;
    estado.totalCliques = 0;
    estado.conquistasFeitas = [];
    estado.upgrades = { cursor: 0, obras: {}, vistos: [] };
    sobraObras = 0;
  }

  const hud = sincronizarHUD;
  sincronizarHUD = function () {
    limpar();
    hud();
  };

  limpar();
  renderizarLoja(true);
  sincronizarHUD();
  salvarJogoSeguro();
})();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js");
      reg.addEventListener("updatefound", () => {
        const worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            console.info("Nova versão disponível — recarregue para aplicar.");
          }
        });
      });
    } catch (err) {
      console.error("Falha ao registrar Service Worker:", err);
    }
  });
}

// ===== MISSÕES, NOTIFICAÇÕES, MULTIPLICADORES E ROBÔS =====
(function () {
  // ----- 1. Multiplicador por construção: 1x, 1,05x, 1,10x ... 1,70x -----
  OBRAS.forEach((o, i) => { o[3] = Math.round(o[3] * (1 + i * 0.05) * 1000) / 1000; });

  // ----- 2. Conquistas (cerca de 210) -----
  const lista = [];
  const grupo = (id, nome, texto, metas, valor) => metas.forEach((meta, i) => {
    const d = (i + 1) / metas.length; // dificuldade de 0 a 1
    lista.push({ id: `m_${id}_${meta}`, nome: `${nome} ${i + 1}`, desc: texto.replace('#', meta.toLocaleString('pt-BR')),
      meta, valor, d, checar: () => valor() >= meta,
      premioMoedas: Math.round(5 + 395 * d * d), premioXp: 5 + Math.round(35 * d) });
  });
  const total = () => OBRAS.reduce((s, [id]) => s + getNivel(`obra_${id}`), 0);
  const comprados = () => (estado.upgrades?.cursor || 0) +
    Object.values(estado.upgrades?.obras || {}).reduce((s, v) => s + v, 0);

  grupo('clique', 'Dedo', 'Clique # vezes na arena',
    [1, 10, 50, 100, 250, 500, 750, 1000, 1500, 2000, 3000, 4000, 5000, 7500, 10000, 15000, 20000, 30000, 50000, 100000],
    () => estado.totalCliques);
  grupo('venda', 'Comerciante', 'Venda na lixeira # vezes',
    [1, 5, 10, 25, 50, 75, 100, 150, 200, 300, 500, 750, 1000, 1500, 2000], () => estado.totalVendas);
  grupo('cheio', 'Lote cheio', 'Venda com o inventário cheio # vezes',
    [1, 5, 10, 25, 50, 100, 150, 200, 300, 500], () => getNivel('cheias'));
  grupo('tempo', 'Plantão', 'Jogue por # minutos no total',
    [1, 3, 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, 300, 420, 600, 900, 1200, 1800, 3000],
    () => Math.floor(tempoJogadoMs / 60000));
  grupo('chunk', 'Faxina', 'Chegue ao chunk #',
    [2, 3, 4, 5, 6, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 50, 60, 75, 100, 150], () => maiorChunkAlcanco() + 1);
  grupo('obras', 'Cidade', 'Tenha # construções no total',
    [1, 3, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200, 300, 400], total);
  OBRAS.forEach(([id, nome]) => grupo(id, nome, `Tenha # de ${nome}`, [1, 10, 25, 50], () => getNivel(`obra_${id}`)));
  grupo('renda', 'Renda', 'Alcance # moedas por segundo',
    [1, 5, 10, 25, 50, 100, 250, 500, 1000, 5000], () => rendaObrasPorSeg());
  grupo('up', 'Inventor', 'Compre # upgrades', [1, 3, 5, 10, 15, 25], comprados);
  grupo('mochila', 'Mochileiro', 'Melhore a mochila até o nível #', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], () => getNivel('mochila'));
  grupo('oficina', 'Oficina', 'Melhore os robôs # vezes', [1, 5, 10, 20, 30],
    () => ['velocidade', 'carga', 'descarga', 'eficiencia'].reduce((s, k) => s + getNivel(`robo_${k}`), 0));
  grupo('raro', 'Caçador', 'Colete # vírus especiais', [1, 5, 10, 25, 50, 100, 250, 500], () => estado.totalVariaveis);
  grupo('sala', 'Explorador', 'Libere a sala #', [2, 3, 5, 7, 10],
    () => NOMES_SALAS.filter((_, i) => salaDesbloqueada(i)).length);
  grupo('asc', 'Fênix', 'Ascenda # vezes', [1, 3, 5], () => estado.renascimentos);
  grupo('robo', 'Equipe', 'Tenha # robôs', [1, 3], () => getNivel('robo'));
  grupo('mexer', 'Quem mandou mexer', 'Sobrecarregue um robô', [1], () => getNivel('sobrecargas'));
  Object.assign(lista[lista.length - 1], { nome: 'Quem mandou mexer', d: 0.15, premioMoedas: 25 });

  lista.sort((a, b) => a.d - b.d); // da mais fácil para a mais difícil
  CONQUISTAS.splice(0, CONQUISTAS.length, ...lista);
  estado.conquistasFeitas = estado.conquistasFeitas.filter((id) => id.startsWith('m_'));
  if (!estado.niveis.conq200) { // o que você já fez é marcado sem pagar de novo
    estado.niveis.conq200 = 1;
    lista.filter((q) => q.checar()).forEach((q) => estado.conquistasFeitas.push(q.id));
  }

  // ----- 3. Card da missão atual -----
  const card = criarElemento('div', ['oculto']);
  card.style.cssText = 'position:fixed; left:8px; top:50%; width:180px; z-index:40; padding:10px; border-radius:10px; ' +
    'background:rgba(15,23,42,.65); border:1px solid rgba(56,189,248,.35); font-size:12px; pointer-events:none;';
  const texto = criarElemento('div');
  const barra = criarElemento('progress');
  barra.style.cssText = 'width:100%; height:6px; accent-color:#22c55e;';
  const conta = criarElemento('small');
  card.append(criarElemento('strong', [], '🎯 MISSÃO'), texto, barra, conta);
  document.body.appendChild(card);

  // ----- 4. Bolinha de notificação nas abas -----
  const vistos = new Map();
  function notificar() {
    document.querySelectorAll('.aba-btn').forEach((aba) => {
      const painel = aba.dataset.aba ? document.getElementById(aba.dataset.aba) : document.getElementById('aba-upgrades');
      if (!painel) return;
      const agora = [];
      painel.querySelectorAll('button').forEach((b) => {
        const nome = b.querySelector('span')?.textContent;
        if (!b.closest('.bloqueado-chunk')) agora.push(`${nome}!`);
        if (!b.disabled) agora.push(`${nome}$`);
      });
      let antes = vistos.get(aba);
      if (!antes || aba.classList.contains('ativa')) antes = agora;
      else antes = antes.filter((k) => agora.includes(k));
      vistos.set(aba, antes);
      aba.classList.toggle('novidade', agora.some((k) => !antes.includes(k)));
    });
  }

  setInterval(() => {
    if (!jogoIniciado) return;
    notificar();
    const q = CONQUISTAS.find((c) => !estado.conquistasFeitas.includes(c.id));
    card.classList.toggle('oculto', !q || tutorialAtivo);
    if (!q) return;
    texto.textContent = q.desc;
    barra.max = q.meta;
    barra.value = Math.min(q.meta, q.valor());
    conta.textContent = `${Math.floor(barra.value)}/${q.meta} · +${q.premioMoedas} moedas`;
  }, 500);

  // ----- 5. Robôs: recarga do turbo e sobrecarga -----
  el.arenaVirus.addEventListener('pointerdown', (e) => {
    const s = spritesAtivos.find((r) => r.node.contains(e.target));
    if (!s) return;
    e.stopPropagation(); // substitui o clique antigo
    const agora = performance.now();
    if (agora < (s.sobreAte || 0)) return;
    s.cliques = agora - (s.toque || 0) < 600 ? s.cliques + 1 : 1;
    s.toque = agora;
    if (s.cliques >= 5) {
      s.cliques = 0;
      s.turboAte = 0;
      s.sobreAte = s.pausa = agora + 15000;
      estado.niveis.sobrecargas = getNivel('sobrecargas') + 1;
      checarConquistas();
    } else if (s.cliques === 2 && agora >= (s.cdAte || 0)) {
      s.turboAte = agora + 10000;
      s.cdAte = agora + 30000;
      s.pausa = 0;
    }
  }, true);

  setInterval(() => {
    const agora = performance.now();
    spritesAtivos.forEach((s) => {
      if (!s.anel) {
        s.anel = criarElemento('i');
        s.anel.style.cssText = 'position:absolute; top:-32px; left:10px; width:13px; height:13px; border-radius:50%;';
        s.node.appendChild(s.anel);
      }
      const resta = Math.max(0, (s.cdAte || 0) - agora) / 30000;
      s.anel.style.background = resta ? `conic-gradient(#facc15 ${resta * 360}deg, #1e293b 0)` : '#22c55e';
      s.node.classList.toggle('sobrecarga', agora < (s.sobreAte || 0));
    });
  }, 100);

  const css = document.createElement('style');
  css.textContent = `
    .aba-btn { position:relative; }
    .aba-btn.novidade::after { content:''; position:absolute; top:-3px; right:-3px; width:10px; height:10px;
      border-radius:50%; background:#ef4444; }
    .ferramenta-sprite.robo.sobrecarga { background:#475569 !important; box-shadow:0 0 16px #ef4444 !important; }
    .sobrecarga > span { display:inline-block; animation:tremer .15s infinite alternate; }
    .sobrecarga::after { content:'💫'; position:absolute; right:-10px; bottom:-8px; }
    @keyframes tremer { from { transform:rotate(-30deg); } to { transform:rotate(30deg); } }
  `;
  document.head.appendChild(css);

  renderizarLoja(true);
  sincronizarHUD();
  salvarJogoSeguro();
})();
