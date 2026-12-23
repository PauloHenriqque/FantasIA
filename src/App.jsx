import { useEffect, useState } from 'react'
import { PLAYER_HP, sanitize, rollD20, isSuccess, points } from './rules'
import { byName, newOrder } from './monsters'
import { offer, hostility } from './extras'
import { fx, names, startItems } from './traits'
import Creator from './Creator'
import { optionsFor } from './options'
import { continueScene } from './scene'
import { judge } from './master'
import { Arena, Dice } from './Arena'

const load = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch {} }
const noHits = { pacifica: 0, ofensiva: 0 }
const fresh = () => ({ run: { order: newOrder(), i: 0, hp: PLAYER_HP, hits: noHits, history: [], spared: 0, slain: 0,
    cls: null, items: [], favors: 0, reward: null },
  verdict: null, result: null })
const restore = () => {
  try {
    const s = JSON.parse(load('run', ''))
    if ((!s.run.cls || s.run.char) && s.run.order.every(byName)) return s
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
  const traits = run.char?.traits || []
  const maxHp = PLAYER_HP + fx(traits, 'hp')
  const dead = run.hp <= 0
  const won = !monster

  const restart = () => { setGame(fresh()); setAction(''); setError('') }

  const patch = (p) => setGame((g) => ({ ...g, run: { ...g.run, ...p } }))

  function askFavor() {
    setGame((g) => ({ ...g, run: { ...g.run, favors: g.run.favors - 1 },
      verdict: { ...g.verdict, bonus: g.verdict.bonus + 5, helped: true } }))
  }

  // modificadores do personagem valem para opções prontas e texto livre
  const adjust = (v) => ({ ...v,
    bonus: v.bonus + fx(traits, v.approach === 'pacifica' ? 'pac' : 'ofe'),
    difficulty: Math.min(19, v.difficulty + hostility(run)) })

  function choose(option) {
    const used = run.history.filter((h) => h.action === option.action).length
    setError('')
    setGame((g) => ({ ...g, result: null,
      verdict: adjust({ ...option, difficulty: option.difficulty + used * 3 }) }))
  }

  async function send() {
    setBusy(true); setError('')
    try {
      const { sprite, ...info } = monster
      info.look = run.scene || info.look
      const v = sanitize(await judge({ key, model, monster: info, action, history: run.history,
        classe: run.cls, inventario: run.items, hostilidade: hostility(run) }))
      setGame((g) => ({ ...g, verdict: adjust({ ...v, action }), result: null }))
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
    const next = { ...run, hits, hp: ok ? run.hp : run.hp - Math.max(1, monster.damage - fx(traits, 'armor')),
      history: [...run.history, { action: verdict.action, ok }] }
    // cena provisória, usada se o mestre não puder continuar
    next.scene = `Você tentou: "${verdict.action}". ${ok ? verdict.success : verdict.failure} ${monster.name} segue diante de você, atento ao próximo passo.`
    next.options = null
    if (beaten) Object.assign(next, {
      scene: null,
      favors: run.favors + (peace ? 1 : 0),
      reward: run.i + 1 < run.order.length ? offer(run.items) : null, i: run.i + 1, hits: noHits, history: [],
      spared: run.spared + (peace ? 1 : 0), slain: run.slain + (peace ? 0 : 1),
      hp: Math.min(maxHp, next.hp + Math.max(0, (peace ? 6 : 4) + fx(traits, 'heal'))) })
    const outcome = beaten ? ` ${monster.name} ${peace ? 'deixa você passar.' : 'foi derrotado.'}` : ''
    const text = (ok ? verdict.success : verdict.failure) + (ok ? ` (-${gained})` : '') + outcome
    setGame({ run: next, verdict: null, result: { die, ok, beaten, text } })
    setAction('')
    if (!beaten && next.hp > 0 && key) evolve(next, verdict.action, ok)
  }

  async function evolve(next, done, ok) {
    setBusy(true); setError('')
    try {
      const { sprite, ...info } = monster
      const more = await continueScene({ key, model, monster: info, cenaAnterior: run.scene || info.look,
        acao: done, deuCerto: ok, history: next.history, inventario: next.items })
      // ignora a resposta se a run mudou enquanto o mestre escrevia
      setGame((g) => g.run.history.length === next.history.length && g.run.i === next.i && g.run.order.join() === next.order.join()
        ? { ...g, run: { ...g.run, ...more } } : g)
    } catch { setError('O mestre não conseguiu continuar a cena. Siga com as opções abaixo ou escreva sua ação.') }
    setBusy(false)
  }

  return (
    <main>
      <header><span>Vida {Math.max(0, run.hp)}/{maxHp}</span>
        <span>Combate {Math.min(run.i + 1, run.order.length)}/{run.order.length}</span></header>
      {result && (
        <section className="result" aria-live="polite">
          <div className={`die ${result.ok ? 'ok' : 'bad'}`}>{result.die}</div>
          <p>{result.text}</p>
        </section>
      )}
      {!run.cls ? (
        <>
          <Creator onPlay={(char) => patch({ char, cls: `${char.name} (${names(char.traits).join(', ')})`,
            intro: true, items: startItems(char.traits), hp: PLAYER_HP + fx(char.traits, 'hp') })} />
        </>
      ) : run.intro ? (
        <>
          <h1>A Brasa das Histórias</h1>
          <p>Na vila de Candeia, ninguém mais sonha. As crianças esqueceram as brincadeiras e os velhos já não lembram os contos.</p>
          <p>Tudo começou quando um dragão levou a Brasa das Histórias para o alto da Torre de FantasIA, um lugar de salas abandonadas onde quem ficou foi mudado pela magia.</p>
          <p>Você é {run.char.name}, a última pessoa de Candeia que ainda consegue imaginar. Suba a torre e traga a Brasa de volta, lutando ou convencendo quem estiver no caminho.</p>
          <button onClick={() => patch({ intro: false })}>Entrar na torre</button>
        </>
      ) : run.reward && !dead ? (
        <>
          <h1>Escolha um item</h1>
          {run.reward.map((i) => (
            <button key={i} onClick={() => patch({ items: [...run.items, i], reward: null })}>{i}</button>
          ))}
        </>
      ) : dead || won ? (
        <>
          <h1>{dead ? 'Você caiu na torre' : 'A Brasa voltou para Candeia'}</h1>
          <p>Poupados {run.spared}, abatidos {run.slain}.</p>
          <button onClick={restart}>Nova run</button>
        </>
      ) : (
        <>
          <h1>{monster.name}</h1>
          <Arena monster={monster} result={result} look={run.char.look} />
          <p aria-live="polite">{run.scene || monster.look}</p>
          {busy && <p>O mestre pensa…</p>}
          <p>{run.cls}. Mochila: {run.items.join(', ') || 'vazia'}.</p>
          {hostility(run) > 0 && <p>Sua fama de matador assusta: dificuldade +{hostility(run)}.</p>}
          {[['Calma', monster.calm, run.hits.pacifica], ['Vida', monster.hp, run.hits.ofensiva]].map(([name, max, got]) => (
            <label key={name}>
              {name} {Math.max(0, max - got)}/{max}
              <progress max={max} value={Math.max(0, max - got)} style={{ width: '100%' }} />
            </label>
          ))}
          {verdict ? (
            <>
              <p>{verdict.reason}<br />Precisa de {verdict.difficulty}, bônus {verdict.bonus}.</p>
              {run.favors > 0 && !verdict.helped &&
                <button onClick={askFavor}>Chamar um aliado poupado (+5), restam {run.favors}</button>}
              <Dice onDone={roll} />
            </>
          ) : (
            <>
              {(run.options || optionsFor(monster.name, run.order.join())
                .filter((o) => !run.history.some((h) => h.action === o.action))).map((o) => (
                <button key={o.action} disabled={busy} onClick={() => choose(o)}>{o.action}</button>
              ))}
              <label htmlFor="a">Ou descreva sua própria ação:</label>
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