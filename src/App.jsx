import { useEffect, useState } from 'react'
import { PLAYER_HP, sanitize, rollD20, isSuccess, points } from './rules'
import { byName, newOrder } from './monsters'
import { judge } from './master'
import { Arena, Dice } from './Arena'

const load = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} }
const noHits = { pacifica: 0, ofensiva: 0 }
const fresh = () => ({ run: { order: newOrder(), i: 0, hp: PLAYER_HP, hits: noHits, history: [], spared: 0, slain: 0 },
  verdict: null, result: null })
const restore = () => {
  try {
    const s = JSON.parse(load('run', ''))
    if (s.run.order.every(byName)) return s
  } catch {}
  return fresh()
}

export default function App() {
  const [game, setGame] = useState(restore)
  const { run, verdict, result } = game
  const [action, setAction] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [key, setKey] = useState(() => load('key', ''))
  const [model, setModel] = useState(() => load('model', 'gemini-flash-latest'))

  // salva tudo, inclusive o julgamento pendente
  useEffect(() => save('run', JSON.stringify(game)), [game])

  const monster = byName(run.order[run.i])
  const dead = run.hp <= 0
  const won = !monster

  const restart = () => { setGame(fresh()); setAction(''); setError('') }

  async function send() {
    setBusy(true); setError('')
    try {
      const { sprite, ...info } = monster
      const v = sanitize(await judge({ key, model, monster: info, action, history: run.history }))
      setGame((g) => ({ ...g, verdict: { ...v, action }, result: null }))
    } catch (e) { setError(e.message) }
    setBusy(false)
  }

  function roll() {
    const die = rollD20()
    const ok = isSuccess(die, verdict)
    const gained = ok ? points(die, verdict) : 0
    const hits = { ...run.hits }
    hits[verdict.approach] += gained
    const peace = verdict.approach === 'pacifica'
    const beaten = hits[verdict.approach] >= (peace ? monster.calm : monster.hp)
    const next = { ...run, hits, hp: ok ? run.hp : run.hp - monster.damage,
      history: [...run.history, { action: verdict.action, ok }] }
    if (beaten) Object.assign(next, { i: run.i + 1, hits: noHits, history: [],
      spared: run.spared + (peace ? 1 : 0), slain: run.slain + (peace ? 0 : 1),
      hp: Math.min(PLAYER_HP, next.hp + (peace ? 6 : 4)) })
    const outcome = beaten ? ` ${monster.name} ${peace ? 'deixa você passar.' : 'foi derrotado.'}` : ''
    const text = (ok ? verdict.success : verdict.failure) + (ok ? ` (-${gained})` : '') + outcome
    setGame({ run: next, verdict: null, result: { die, ok, beaten, text } })
    setAction('')
  }

  return (
    <main>
      <header><span>Vida {Math.max(0, run.hp)}/{PLAYER_HP}</span>
        <span>Combate {Math.min(run.i + 1, run.order.length)}/{run.order.length}</span></header>
      {result && (
        <section className="result" aria-live="polite">
          <div className={`die ${result.ok ? 'ok' : 'bad'}`}>{result.die}</div>
          <p>{result.text}</p>
        </section>
      )}
      {dead || won ? (
        <>
          <h1>{dead ? 'Você caiu na masmorra' : 'Você atravessou a masmorra'}</h1>
          <p>Poupados {run.spared}, abatidos {run.slain}.</p>
          <button onClick={restart}>Nova run</button>
        </>
      ) : (
        <>
          <h1>{monster.name}</h1>
          <Arena monster={monster} result={result} />
          <p>{monster.look}</p>
          {[['Calma', monster.calm, run.hits.pacifica], ['Vida', monster.hp, run.hits.ofensiva]].map(([name, max, got]) => (
            <label key={name}>
              {name} {Math.max(0, max - got)}/{max}
              <progress max={max} value={Math.max(0, max - got)} style={{ width: '100%' }} />
            </label>
          ))}
          {verdict ? (
            <>
              <p>{verdict.reason}<br />Precisa de {verdict.difficulty}, bônus {verdict.bonus}.</p>
              <Dice onDone={roll} />
            </>
          ) : (
            <>
              <label htmlFor="a">O que você faz?</label>
              <textarea id="a" rows="3" maxLength="300" value={action} onChange={(e) => setAction(e.target.value)} />
              <button disabled={busy || !action.trim()} onClick={send}>{busy ? 'O mestre pensa…' : 'Declarar ação'}</button>
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </>
      )}
      <details>
        <summary>Configurar mestre</summary>
        <label htmlFor="k">Chave da API do Gemini (fica só neste aparelho)</label>
        <input id="k" type="password" value={key} onChange={(e) => { setKey(e.target.value.trim()); save('key', e.target.value.trim()) }} />
        <label htmlFor="m">Modelo</label>
        <input id="m" value={model} onChange={(e) => { setModel(e.target.value.trim()); save('model', e.target.value.trim()) }} />
        <button onClick={restart}>Abandonar run</button>
      </details>
    </main>
  )
}