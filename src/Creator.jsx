import { useState } from 'react'
import { Sprite, heroRows } from './Arena'
import { TRAITS, PRESETS, colorsOf, LOOK, START, DEFAULT_LOOK, pointsLeft } from './traits'

const stored = () => { try { return JSON.parse(localStorage.getItem('chars')) || [] } catch { return [] } }

export default function Creator({ onPlay }) {
  const [char, setChar] = useState({ name: '', traits: [], look: DEFAULT_LOOK })
  const [saved, setSaved] = useState(stored)
  const left = pointsLeft(char.traits)

  const keep = (list) => { setSaved(list); try { localStorage.setItem('chars', JSON.stringify(list)) } catch {} }
  const toggle = (id) => setChar((c) => ({ ...c,
    traits: c.traits.includes(id) ? c.traits.filter((t) => t !== id) : [...c.traits, id] }))
  const ready = char.name.trim() && left >= 0

  return (
    <>
      <h1>Seu personagem</h1>
      <p>Comece de um modelo ou de um salvo:</p>
      {PRESETS.map((p) => <button key={p.name} onClick={() => setChar(p)}>{p.name}</button>)}
      {saved.map((p) => (
        <div key={p.name} style={{ display: 'flex', gap: '.5rem' }}>
          <button onClick={() => setChar(p)}>{p.name} (salvo)</button>
          <button style={{ width: 'auto' }} onClick={() => keep(saved.filter((x) => x !== p))}>Excluir</button>
        </div>
      ))}
      <div className="arena" style={{ justifyContent: 'center' }}>
        <Sprite rows={heroRows(char.look)} label="Prévia do personagem" colors={colorsOf(char.look)} />
      </div>
      <label>Nome
        <input value={char.name} maxLength="20" onChange={(e) => setChar({ ...char, name: e.target.value })} />
      </label>
      {Object.entries(LOOK).map(([part, { label, options }]) => (
        <label key={part}>{label}
          <select value={char.look[part]} onChange={(e) => setChar({ ...char, look: { ...char.look, [part]: e.target.value } })}>
            {Object.keys(options).map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      ))}
      <p role="status">Pontos disponíveis: {left} (você começa com {START})</p>
      {TRAITS.map((t) => (
        <label key={t.id} style={{ display: 'flex', gap: '.6rem' }}>
          <input type="checkbox" style={{ width: 'auto' }} checked={char.traits.includes(t.id)} onChange={() => toggle(t.id)} />
          <span>{t.name} ({t.cost > 0 ? `custa ${t.cost}` : `dá ${-t.cost}`}): {t.info}</span>
        </label>
      ))}
      <button disabled={!ready} onClick={() => keep([...saved.filter((p) => p.name !== char.name), char])}>Salvar personagem</button>
      <button disabled={!ready} onClick={() => onPlay(char)}>Jogar</button>
    </>
  )
}