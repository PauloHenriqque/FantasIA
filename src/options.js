export const STATS = { b: [10, 2, 9], m: [13, 0, 5], r: [16, -1, 2] }
const DATA = {
  'Golem de Musgo': [
    ['b', 'p', 'Regar a flor com água das goteiras, levada nas mãos', 'A flor se ergue e o golem abaixa os braços.', 'Você se aproxima rápido demais e ele o empurra.'],
    ['m', 'o', 'Forçar uma das juntas com um pedaço de ferro caído', 'A junta estala e o gigante vacila.', 'O ferro escorrega e o punho de pedra o acerta.'],
    ['r', 'o', 'Golpear o peito para arrancar a flor', 'Uma lasca de pedra se solta.', 'Furioso, o golem o arremessa longe.'],
  ],
  'Rainha dos Ratos': [
    ['b', 'p', 'Elogiar a coroa e oferecer um banquete das sobras da cozinha', 'Ela se envaidece e prova a comida.', 'Ela desconfia e manda os ratos morderem.'],
    ['m', 'o', 'Acender um pano no fogão e afastá-la', 'Ela recua guinchando.', 'A chama apaga e os ratos avançam.'],
    ['r', 'o', 'Gritar e ameaçar pisar nos súditos', 'Alguns ratos se assustam.', 'Dezenas de ratos sobem pelas suas pernas.'],
  ],
  'Cavaleiro Oco': [
    ['b', 'p', 'Juntar os pedaços do retrato e mostrá-los a ele', 'A armadura para e o nome fica mais claro.', 'Um pedaço cai e ele ergue o braço contra você.'],
    ['m', 'o', 'Soltar as correias podres para desmontar as peças', 'Uma peça cai ruidosamente.', 'Ele se vira e o acerta com a manopla.'],
    ['r', 'o', 'Atacar de frente a placa do peito', 'O metal amassa um pouco.', 'A arma ricocheteia e ele revida.'],
  ],
  'Sapo do Pântano': [
    ['b', 'p', 'Assobiar uma melodia lenta até ele acompanhar', 'Ele reencontra o tom e sorri.', 'Você desafina e leva uma linguada.'],
    ['m', 'o', 'Jogar nele as crostas de sal das pedras', 'Ele se encolhe, ardendo.', 'O sal erra o alvo e ele salta sobre você.'],
    ['r', 'o', 'Socar a barriga escorregadia', 'O golpe o faz engasgar.', 'Sua mão escorrega e você cai na lama.'],
  ],
  'Espectro Bibliotecário': [
    ['b', 'p', 'Guardar os livros nas estantes em silêncio', 'Ele suspira, aliviado.', 'Um livro cai e o grito dele o atinge.'],
    ['m', 'o', 'Alargar a fenda para deixar a luz entrar', 'A luz o faz encolher.', 'A pedra não cede e ele atravessa seu peito.'],
    ['r', 'o', 'Gritar e agitar os braços para espantá-lo', 'Ele recua, confuso.', 'O barulho o enfurece e o frio o queima.'],
  ],
  'Mímico Guloso': [
    ['b', 'p', 'Recolher as migalhas e servi-las a ele', 'Ele mastiga contente e abana a tampa.', 'Ele tenta comer sua mão junto.'],
    ['m', 'o', 'Fazer cócegas nas dobradiças', 'Ele ri e expõe a língua.', 'Ele não acha graça e fecha os dentes em você.'],
    ['r', 'o', 'Chutar a lateral de ferro', 'O ferro amassa um pouco.', 'Seu pé dói e ele o abocanha.'],
  ],
  'Cogumelo Sonolento': [
    ['b', 'p', 'Cantar baixinho e cobrir a entrada de luz', 'Ele boceja e se aninha.', 'Você tropeça e ele solta esporos.'],
    ['m', 'o', 'Abanar o casaco para criar uma ventania', 'O corpo seco se inclina e racha.', 'Os esporos voltam na sua cara.'],
    ['r', 'o', 'Sacudi-lo aos gritos', 'Ele se assusta e perde o equilíbrio.', 'Uma nuvem de esporos o sufoca.'],
  ],
  'Lobo de Cinzas': [
    ['b', 'p', 'Encarar com calma e lavar a pata com água das poças', 'Ele deixa você tirar um espinho.', 'Ele se assusta com o toque e morde.'],
    ['m', 'o', 'Atraí-lo para as poças e chutar água nas brasas', 'As brasas chiam e ele enfraquece.', 'Ele desvia e salta em você.'],
    ['r', 'o', 'Correr para pegá-lo de surpresa pelas costas', 'Você acerta um golpe de raspão.', 'Ele não perdoa quem foge e ataca.'],
  ],
  'Ladrão Duende': [
    ['b', 'p', 'Propor uma troca de charadas pela passagem', 'Ele adora o jogo e baixa a guarda.', 'Ele trapaceia e o acerta com moedas.'],
    ['m', 'o', 'Encará-lo e acusá-lo de esconder a Brasa no bolso', 'Desmascarado, ele se encolhe.', 'Ele joga pó nos seus olhos.'],
    ['r', 'p', 'Pedir educadamente todas as moedas dele', 'Ele hesita, surpreso.', 'Ofendido, ele o esfaqueia na canela.'],
  ],
  'Dragão Entediado': [
    ['b', 'p', 'Propor contar uma história que ele começa e você termina', 'Pela primeira vez, ele se inclina para ouvir.', 'Sua voz falha e ele bufa fogo.'],
    ['m', 'o', 'Mirar a escama que falta sob a asa', 'O dragão urra de dor.', 'A asa se fecha e o derruba.'],
    ['r', 'o', 'Avançar gritando contra o focinho', 'Você arranha uma escama.', 'Ele o cobre de chamas, bocejando.'],
  ],
}

// embaralha sem mudar a cada redesenho
const hash = (s) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7)

export const optionsFor = (monster, seed) =>
  DATA[monster].map(([q, a, text, success, failure]) => {
    const [difficulty, bonus, power] = STATS[q]
    return { action: text, approach: a === 'p' ? 'pacifica' : 'ofensiva', difficulty, bonus, power,
      reason: text, success, failure }
  }).sort((x, y) => hash(x.action + seed) - hash(y.action + seed))