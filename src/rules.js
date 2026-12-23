export const PLAYER_HP = 20

export const MONSTERS = [
  { name: 'Golem de Musgo', damage: 5, calm: 16, hp: 28,
    look: 'Um gigante de pedra protege, com as duas mãos, uma flor murcha no peito.',
    secret: 'Só quer que a flor viva: água, luz ou cuidado o acalmam. Fraco a alavancas nas juntas. Cortes quase não fazem efeito.' },
  { name: 'Rainha dos Ratos', damage: 4, calm: 18, hp: 20,
    look: 'Usa uma coroa de talheres e não para de farejar sua mochila.',
    secret: 'Faminta e vaidosa: comida e elogios funcionam. Teme fogo. Ameaças chamam mais ratos.' },
  { name: 'Cavaleiro Oco', damage: 6, calm: 20, hp: 26,
    look: 'Uma armadura vazia repete baixinho um nome, virada para um retrato rasgado.',
    secret: 'Quer lembrar quem foi: restaurar o retrato ou ouvi-lo o liberta. Armas comuns são fracas; desmontar as peças funciona.' },
]

const clamp = (n, min, max) => Math.min(max, Math.max(min, Math.round(Number(n) || 0)))
export const sanitize = (v) => ({
  ...v,
  approach: v.approach === 'pacifica' ? 'pacifica' : 'ofensiva',
  difficulty: clamp(v.difficulty, 5, 19),
  bonus: clamp(v.bonus, -2, 5),
  power: clamp(v.power, 1, 10),
})
export const rollD20 = () => 1 + Math.floor(Math.random() * 20)
export const isSuccess = (roll, v) =>
  roll === 20 || (roll !== 1 && roll + v.bonus >= v.difficulty)

export const points = (roll, v) => {
  const base = v.power + Math.floor((roll + v.bonus - v.difficulty) / 2)
  return Math.max(1, roll === 20 ? base * 2 : base)
}