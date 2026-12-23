import { MONSTERS as BASE } from './rules'

const m = (name, damage, calm, hp, look, secret, sprite) => ({ name, damage, calm, hp, look, secret, sprite })

const NEW = [
  m('Sapo do Pântano', 4, 16, 20, 'Coaxa fora do ritmo e olha triste para uma flauta afundada.',
    'Quer música. Teme sal. A pele escorrega sob golpes.',
    ['..........','.yy....yy.','.ykmmmmky.','.mmmmmmmm.','mmmffffmmm','mmmmmmmmmm','.mmyyyymm.','.mmyyyymm.','mm.mmmm.mm','mm......mm']),
  m('Espectro Bibliotecário', 5, 18, 22, 'Flutua entre livros caídos e pede silêncio com o dedo.',
    'Aceita silêncio, organizar livros ou uma história nova. Armas atravessam; luz forte o enfraquece.',
    ['...cccc...','..cccccc..','..ckcckc..','..cccccc..','.cccwwccc.','c.cccccc.c','..cccccc..','...cccc...','..c.cc....','.....c....']),
  m('Mímico Guloso', 5, 18, 24, 'Um baú que ronca de fome e finge não ter dentes.',
    'Comida o acalma. Cócegas o fazem abrir. Fraco por dentro.',
    ['..........','.rrrrrrrr.','ryyyyyyyyr','rkwkwkwkwr','rkkffffkkr','rwkwkwkwkr','ryyyyyyyyr','rrrryyrrrr','rrrrrrrrrr','.rr....rr.']),
  m('Cogumelo Sonolento', 4, 14, 24, 'Boceja esporos e reclama do barulho.',
    'Quer dormir: escuridão e canção de ninar. Teme fogo e vento.',
    ['...ffff...','..fwffff..','.ffffffwf.','ffwfffffff','...ssss...','...skks...','...ssss...','..ssssss..','..ssssss..','.ss....ss.']),
  m('Lobo de Cinzas', 6, 20, 22, 'Fareja o ar, mancando, com brasas no pelo.',
    'Tem um espinho na pata. Água apaga a fúria. Respeita quem não foge.',
    ['.a......a.','.aa....aa.','.aaaaaaaa.','.ayaaaaya.','..aaaaaa..','..awkkwa..','aaaaaaaaaa','a.aaaaaa.a','..aa..aa..','..kk..kk..']),
  m('Ladrão Duende', 4, 16, 18, 'Conta moedas sem parar e esconde um dos bolsos.',
    'Gosta de trocas, apostas e charadas. Medroso quando desmascarado.',
    ['..........','m..mmmm..m','mmmmmmmmmm','..mkmmkm..','..mmmmmm..','...wmmw...','..rrrrrr.y','.mrryyrrm.','..rr..rr..','..kk..kk..']),
]

export const BOSS = m('Dragão Entediado', 7, 30, 36, 'Deitado sobre o tesouro, suspira: nada mais o surpreende.',
  'Quer ser surpreendido: enigmas, histórias e ideias originais. Uma escama falta sob a asa. Ataques óbvios falham.',
  ['.y......y.','..rffffr..','..fyffyf..','..ffffff..','f..fkkf..f','ff.ffff.ff','fffyyyyfff','f.fyyyyf.f','..ff..ff..','.yyyyyyyy.'])

// descrições que aparecem no jogo (contêm as pistas)
const LOOKS = {
  'Golem de Musgo': 'Um gigante de pedra coberto de musgo range a cada passo. Com as duas mãos, protege uma flor murcha no peito, crescida em terra seca e rachada. Suas juntas têm frestas largas, e antigos arranhões de espada mal marcaram a rocha.',
  'Rainha dos Ratos': 'Do tamanho de um cachorro, ela usa uma coroa de talheres tortos e ajeita o pelo num caco de espelho. Não para de farejar sua mochila, e a barriga ronca alto. Recua da luz das tochas, enquanto dezenas de olhinhos aguardam um sinal dela.',
  'Cavaleiro Oco': 'Uma armadura vazia, presa por correias podres, repete baixinho um nome que nunca termina. Está virada para um retrato rasgado, cujos pedaços se espalham pelo chão. Espadas quebradas em volta mostram que outros já tentaram a força.',
  'Sapo do Pântano': 'Um sapo enorme, de pele lisa e gotejante, coaxa fora do ritmo, como quem esqueceu uma melodia. Olha triste para uma flauta afundada na lama. Ele desvia com cuidado das crostas brancas de sal nas pedras.',
  'Espectro Bibliotecário': 'Um vulto azulado flutua entre estantes caídas, levando o dedo aos lábios ao menor ruído. Tenta recolher os livros, mas as mãos os atravessam. Relê sempre a mesma página e evita a claridade que entra por uma fenda.',
  'Mímico Guloso': 'Um baú de madeira ronca de fome e finge não ter dentes, embora a baba o denuncie. Há migalhas e ossos ao redor. O ferro é grosso por fora, mas a língua macia escapa pela tampa e ele estremece quando algo roça as dobradiças.',
  'Cogumelo Sonolento': 'Um cogumelo da altura de um homem boceja nuvens de esporos e esfrega os olhos inchados. Resmunga a cada barulho e puxa o chapéu para tapar a luz. O corpo seco se inclina até com uma brisa.',
  'Lobo de Cinzas': 'Um lobo com brasas entre os pelos manca em círculos, lambendo a pata dianteira. Ao redor dele, o chão fumega, menos onde há poças. Ele rosna mais alto para quem vira as costas, mas hesita diante de quem o encara com calma.',
  'Ladrão Duende': 'Um duende de capuz conta as mesmas moedas sem parar e protege um bolso estufado. Propõe apostas a si mesmo e ri das próprias charadas. Sempre que você o olha nos olhos, ele procura a saída.',
  'Dragão Entediado': 'Deitado sobre uma montanha de ouro, o dragão boceja e solta anéis de fumaça. Ao redor há armaduras derretidas de heróis que atacaram do mesmo jeito. Ele suspira que já ouviu todas as histórias. Quando se espreguiça, uma falha nas escamas aparece sob a asa.',
}

export const ALL = [...BASE, ...NEW, BOSS].map((x) => ({ ...x, look: LOOKS[x.name] }))
export const byName = (name) => ALL.find((x) => x.name === name)
// 4 monstros sorteados e o chefe no final
export const newOrder = () => {
  const pool = [...BASE, ...NEW].map((x) => x.name)
  const picked = []
  while (picked.length < 4) picked.push(...pool.splice(Math.floor(Math.random() * pool.length), 1))
  return [...picked, BOSS.name]
}