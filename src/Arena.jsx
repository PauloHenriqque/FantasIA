import { useEffect, useRef, useState } from 'react'
import './arena.css'
import { colorsOf, DEFAULT_LOOK } from './traits'

// Cada letra é um pixel; o ponto é transparente. Edite para mudar os desenhos.
const COLORS = {
  h: '#5a3825', s: '#e0a878', k: '#141414', b: '#3f6fb5', p: '#2e3548', w: '#d9dde3',
  g: '#8b938a', m: '#5f8a4e', f: '#d86a8a', r: '#8a7568', y: '#e0b04a', a: '#9aa7b8', c: '#6fd6e0',
}

const HERO = [
  '..hhhh....', '.hhhhhh...', '.hsksks.w.', '.hssssh.w.', '..ssss..w.',
  '.bbbbbb.w.', 'sbbbbbbsy.', '.bbbbbb...', '..pp.pp...', '..kk.kk...',
]

const MONSTERS = {
  'Golem de Musgo': [
    '..mmmmm...', '.gggggggm.', '.gcgggcgg.', 'mgggggggg.', 'gggmfmgggg',
    'gg.gmg.ggg', 'gg.ggg.gg.', '...ggggg..', '..gg..gg..', '.mgg..ggm.',
  ],
  'Rainha dos Ratos': [
    '..y.y.y...', '..yyyyy...', '.rrrrrrr..', 'frkrrrkrf.', '.rrrrrrr..',
    '..rrfrr...', '.rrrrrrr..', 'rrsrrrsrrf', '.rrrrrrrf.', '..ss.ss...',
  ],
  'Cavaleiro Oco': [
    '...ff.....', '..aaaaa...', '..akkka...', '..ackca...', '.aaaaaaa..',
    'a.aayaa.a.', 'a.aaaaa.a.', '..aa.aa...', '..aa.aa...', '.aaa.aaa..',
  ],
}

// monta o herói camada por camada: ponto = mantém o pixel
export function heroRows(look = DEFAULT_LOOK) {
  const rows = HERO.map((r) => [...r])
  const paint = (y, text) => [...text].forEach((c, x) => { if (c !== '.') rows[y][x] = c === '_' ? '.' : c })
  if (look.style === 'careca') { paint(0, '__________'); paint(1, '__ssss'); paint(2, '.s') }
  if (look.style === 'longo') [2, 3, 4].forEach((y) => paint(y, '.h....h'))
  if (look.beard !== 'nenhuma') paint(4, '..hhhh')
  if (look.beard === 'longa') { paint(3, '..hsshh'); paint(5, '...hh') }
  if (look.hat === 'mago') { paint(0, '...yy'); paint(1, '.yyyyyy') }
  if (look.hat === 'elmo') { paint(0, '..aaaa'); paint(1, '.aaaaaa'); paint(2, '.a....a') }
  if (look.hat === 'chapéu') { paint(0, '..rrrr'); paint(1, 'rrrrrrrr') }
  return rows.map((r) => r.join(''))
}

export function Sprite({ rows, label, hit, colors }) {
  return (
    <svg className={hit ? 'sprite hit' : 'sprite'} viewBox="0 0 10 10" role="img"
      aria-label={label} shapeRendering="crispEdges">
      {rows.flatMap((row, y) => [...row].map((c, x) =>
        COLORS[c] && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors?.[c] || COLORS[c]} />))}
    </svg>
  )
}

// result é o último resultado: quem levou o golpe treme
export function Arena({ monster, result, look = DEFAULT_LOOK }) {
  const colors = colorsOf(look)
  return (
    <div className="arena" key={result ? result.text + result.die : 'start'}>
      <Sprite rows={heroRows(look)} colors={colors} label="Seu avatar" hit={result && !result.ok} />
      <Sprite rows={monster.sprite || MONSTERS[monster.name]} label={monster.name} hit={result?.ok && !result.beaten} />
    </div>
  )
}

export function Dice({ onDone }) {
  const [face, setFace] = useState('d20')
  const [rolling, setRolling] = useState(false)
  const timers = useRef([])
  const clear = () => timers.current.forEach(clearTimeout)
  useEffect(() => clear, [])

  function start() {
    setRolling(true)
    const spin = setInterval(() => setFace(1 + Math.floor(Math.random() * 20)), 80)
    const end = setTimeout(() => { clearInterval(spin); onDone() }, 1100)
    timers.current = [spin, end]
  }

  return (
    <button className={rolling ? 'die roll spinning' : 'die roll'} disabled={rolling} onClick={start}>
      {face}
    </button>
  )
}