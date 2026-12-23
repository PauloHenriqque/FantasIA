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
  'Golem de Musgo': 'No antigo jardim de inverno, a claraboia desabou e a terra rachou. O jardineiro da torre construiu este golem para cuidar das plantas e nunca voltou. Coberto de musgo, ele protege com as duas mãos a última flor, já murcha. Há frestas largas em suas juntas e arranhões de espada que mal marcaram a pedra.',
  'Rainha dos Ratos': 'A cozinha real foi abandonada no meio de um banquete. Uma ratinha faminta sobreviveu ali, cresceu e se coroou com talheres tortos, jurando que seu povo nunca mais passaria fome. Ela se admira num caco de espelho, fareja sua mochila e recua da luz do velho fogão. Muitos olhinhos esperam um sinal dela.',
  'Cavaleiro Oco': 'Na galeria dos guardiões, um cavaleiro jurou proteger a Brasa e esperar por alguém. O tempo levou seu corpo e suas lembranças, mas não a armadura. Agora ela repete um nome incompleto diante de um retrato rasgado, com os pedaços espalhados. Espadas quebradas contam como outros tentaram passar.',
  'Sapo do Pântano': 'As cisternas transbordaram e viraram um pântano. Este sapo era o músico do poço e cantava para os viajantes, até sua flauta afundar e ele esquecer a melodia. Enorme e gotejante, coaxa fora do ritmo e olha para a lama. Contorna com cuidado as crostas de sal nas pedras.',
  'Espectro Bibliotecário': 'Na biblioteca, as histórias começaram a sumir das páginas. O bibliotecário se recusou a partir antes de pôr tudo em ordem, e ficou mesmo depois de morrer. O vulto azulado pede silêncio e tenta recolher livros que suas mãos atravessam. Ele relê uma página em branco e foge da luz que entra por uma fenda.',
  'Mímico Guloso': 'A câmara do tesouro foi esvaziada quando o dragão levou o ouro. Restou um baú que ninguém alimenta há anos e que aprendeu a morder para comer. Ele ronca de fome entre migalhas e ossos, fingindo não ter dentes. O ferro é grosso por fora, mas a língua é macia e ele estremece quando tocam suas dobradiças.',
  'Cogumelo Sonolento': 'Nas adegas úmidas, um cogumelo cresceu sobre os barris e absorveu os sonhos que escorriam da torre. Ele só quer terminar o próprio sonho, mas os aventureiros não param de acordá-lo. Boceja nuvens de esporos, resmunga a cada barulho e puxa o chapéu contra a luz. Seu corpo seco se inclina com qualquer brisa.',
  'Lobo de Cinzas': 'Os antigos canis queimaram quando o dragão chegou. Um lobo de guarda ficou para trás e voltou com brasas entre os pelos, sem confiar em quem fugiu. Ele manca e lambe a pata dianteira. O chão fumega ao redor, menos nas poças, e ele hesita diante de quem o encara com calma.',
  'Ladrão Duende': 'Este duende entrou na torre para roubar a Brasa e se perdeu nos corredores. Para não enlouquecer, faz apostas consigo mesmo e conta sempre as mesmas moedas. Ri das próprias charadas e protege um bolso estufado. Quando olhado nos olhos, procura a saída.',
  'Dragão Entediado': 'No topo da torre, o dragão guarda a Brasa das Histórias sobre uma montanha de ouro. Ele a tomou porque queria todos os contos só para si, mas já os ouviu todos, e sem gente para contar outros nada novo nasce. Boceja fumaça entre armaduras derretidas de heróis que atacaram do mesmo jeito. Ao se espreguiçar, mostra uma falha nas escamas sob a asa.',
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