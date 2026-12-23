export const START = 4
const t = (id, name, cost, info, fx) => ({ id, name, cost, info, fx })

export const TRAITS = [
  t('labia', 'Lábia', 4, '+2 em ações pacíficas', { pac: 2 }),
  t('forte', 'Braço forte', 4, '+2 em ações ofensivas', { ofe: 2 }),
  t('sagaz', 'Sagaz', 5, '+1 em qualquer ação', { pac: 1, ofe: 1 }),
  t('robusto', 'Robusto', 3, '+6 de vida máxima', { hp: 6 }),
  t('casca', 'Casca grossa', 3, '-1 de dano recebido', { armor: 1 }),
  t('curandeiro', 'Curandeiro', 2, '+3 de cura após vencer', { heal: 3 }),
  t('preparado', 'Preparado', 2, 'começa com Tocha e Pão', { items: ['Tocha', 'Pão'] }),
  t('musico', 'Músico', 2, 'começa com Flauta', { items: ['Flauta'] }),
  t('armado', 'Armado', 2, 'começa com Espada', { items: ['Espada'] }),
  t('frageis', 'Ossos frágeis', -4, '-6 de vida máxima', { hp: -6 }),
  t('timido', 'Tímido', -3, '-2 em ações pacíficas', { pac: -2 }),
  t('fraco', 'Franzino', -3, '-2 em ações ofensivas', { ofe: -2 }),
  t('azarado', 'Desajeitado', -4, '-1 em qualquer ação', { pac: -1, ofe: -1 }),
  t('lento', 'Cicatriza devagar', -2, '-3 de cura após vencer', { heal: -3 }),
]

// soma o efeito de um tipo entre as habilidades escolhidas
export const fx = (ids, key) => ids.reduce((n, id) => n + (TRAITS.find((x) => x.id === id)?.fx[key] || 0), 0)
export const startItems = (ids) => ids.flatMap((id) => TRAITS.find((x) => x.id === id)?.fx.items || [])
export const names = (ids) => TRAITS.filter((x) => ids.includes(x.id)).map((x) => x.name)
export const pointsLeft = (ids) => START - TRAITS.filter((x) => ids.includes(x.id)).reduce((n, x) => n + x.cost, 0)

export const LOOK = {
  skin: { label: 'Pele', options: { clara: '#f1c9a5', média: '#c98d5f', escura: '#7a4a2e' } },
  hair: { label: 'Cor do cabelo', options: { castanho: '#5a3825', preto: '#1c1712', loiro: '#d9b35b', ruivo: '#b5502a', branco: '#dcdcdc' } },
  style: { label: 'Cabelo', options: { curto: 1, longo: 1, careca: 1 } },
  beard: { label: 'Barba', options: { nenhuma: 1, curta: 1, longa: 1 } },
  hat: { label: 'Chapéu', options: { nenhum: 1, mago: 1, elmo: 1, chapéu: 1 } },
  clothes: { label: 'Roupa', options: { azul: '#3f6fb5', vermelha: '#a63d3d', verde: '#3f7d4e', roxa: '#6b4a9c', preta: '#2b2b30' } },
}
export const DEFAULT_LOOK = { skin: 'média', hair: 'castanho', style: 'curto', beard: 'nenhuma', hat: 'nenhum', clothes: 'azul' }

const preset = (name, traits, look) => ({ name, traits, look: { ...DEFAULT_LOOK, ...look } })
export const PRESETS = [
  preset('Bardo', ['labia', 'musico', 'fraco'], { style: 'longo', hat: 'chapéu', clothes: 'roxa' }),
  preset('Guerreiro', ['forte', 'robusto', 'armado', 'timido', 'lento'], { beard: 'curta', hat: 'elmo', clothes: 'vermelha' }),
  preset('Sábio', ['sagaz', 'curandeiro', 'frageis'], { hair: 'branco', beard: 'longa', hat: 'mago' }),
]
export const colorsOf = (l) => ({ s: LOOK.skin.options[l.skin], h: LOOK.hair.options[l.hair], b: LOOK.clothes.options[l.clothes] })