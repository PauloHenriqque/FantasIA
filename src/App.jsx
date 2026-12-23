import { useState } from 'react'
import { MONSTERS, PLAYER_HP, points, sanitize, rollD20, isSuccess } from './rules'
import { judge } from './master'
import { Arena, Dice } from './Arena'

const load = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch { } }
const start = { i: 0, hp: PLAYER_HP, hits: { pacifica: 0, ofensiva: 0 }, history: [], spared: 0, slain: 0 }

export default function App() {
  const [run, setRun] = useState(start)
  const [action, setAction] = useState('')
  const [verdict, setVerdict] = useState(null)
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [key, setKey] = useState(() => load('key', ''))
  const [model, setModel] = useState(() => load('model', 'gemini-flash-latest'))

  const monster = MONSTERS[run.i]
  const dead = run.hp <= 0
  const won = !monster

  async function send() {
    setBusy(true); setError(''); setResult(null)
    try {
      setVerdict(sanitize(await judge({ key, model, monster, action, history: run.history })))
    } catch (e) { setError(e.message) }
    setBusy(false)
  }

  function roll() {
    const die = rollD20()
    const ok = isSuccess(die, verdict)
    const hits = { ...run.hits }
    const gained = ok ? points(die, verdict) : 0
    hits[verdict.approach] += gained
    const goal = verdict.approach === 'pacifica' ? monster.calm : monster.hp
    const beaten = hits[verdict.approach] >= goal
    const next = {
      ...run, hits, hp: ok ? run.hp : run.hp - monster.damage,
      history: [...run.history, { action, ok }]
    }
    if (beaten) {
      const peace = verdict.approach === 'pacifica'
      Object.assign(next, {
        i: run.i + 1, hits: start.hits, history: [],
        spared: run.spared + (peace ? 1 : 0), slain: run.slain + (peace ? 0 : 1),
        hp: peace ? Math.min(PLAYER_HP, next.hp + 4) : next.hp
      })
    }
    const outcome = beaten ? ` ${monster.name} ${verdict.approach === 'pacifica' ? 'deixa você passar.' : 'foi derrotado.'}` : ''
    setResult({ die, ok, beaten, text: (ok ? verdict.success : verdict.failure) + (ok ? ` (-${gained})` : '') + outcome })
    setRun(next); setVerdict(null); setAction('')
  }

  return (
    <main>
      <header><span>Vida {Math.max(0, run.hp)}/{PLAYER_HP}</span><span>Poupados {run.spared}, abatidos {run.slain}</span></header>
      {result && (
        <section className="result" aria-live="polite">
          <div className={`die ${result.ok ? 'ok' : 'bad'}`}>{result.die}</div>
          <p>{result.text}</p>
        </section>
      )}
      {dead || won ? (
        <>
          <h1>{dead ? 'Você caiu na masmorra' : 'Você atravessou a masmorra'}</h1>
          <button onClick={() => { setRun(start); setResult(null) }}>Nova run</button>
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
      </details>
    </main>
  )
}
