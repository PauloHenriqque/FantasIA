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

export const ALL = [...BASE, ...NEW, BOSS]
export const byName = (name) => ALL.find((x) => x.name === name)
// 4 monstros sorteados e o chefe no final
export const newOrder = () => {
  const pool = [...BASE, ...NEW].map((x) => x.name)
  const picked = []
  while (picked.length < 4) picked.push(...pool.splice(Math.floor(Math.random() * pool.length), 1))
  return [...picked, BOSS.name]
}