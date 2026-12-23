import { STATS } from './options'

const SYSTEM = `Você é o mestre de um RPG de mesa. A última ação do jogador já teve o resultado definido ("deuCerto").
Continue a história a partir dela, sem mudar o resultado nem encerrar o combate.
"cena": 3 ou 4 frases sobre como o monstro e o local ficaram, com as consequências do que foi feito
(o que quebrou, molhou, acendeu ou mudou no humor) e uma pista para o próximo passo.
"opcoes": 3 próximas ações curtas que só façam sentido nesta nova situação, sem itens fora do "inventario":
uma "b" (boa), uma "m" (mediana) e uma "r" (ruim), sem indicar no texto qual é qual.
Responda só em JSON, em português:
{"cena":"...","opcoes":[{"qualidade":"b"|"m"|"r","approach":"pacifica"|"ofensiva","texto":"...",
"sucesso":"1 frase","falha":"1 frase"}]}`

export async function continueScene({ key, model, ...context }) {
  const call = (m) => fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: JSON.stringify(context) }] }],
      generationConfig: { responseMimeType: 'application/json' },
    }),
  })
  let res = await call(model)
  if (res.status === 503) res = await call('gemini-3.5-flash-lite')
  if (!res.ok) throw new Error(`erro ${res.status}`)
  const data = await res.json()
  const json = JSON.parse(data.candidates[0].content.parts.map((p) => p.text || '').join(''))
  const options = json.opcoes.slice(0, 3).map((o) => {
    const [difficulty, bonus, power] = STATS[o.qualidade] || STATS.m
    return { action: o.texto, reason: o.texto, approach: o.approach === 'pacifica' ? 'pacifica' : 'ofensiva',
      difficulty, bonus, power, success: o.sucesso, failure: o.falha }
  })
  if (!json.cena || options.length < 3) throw new Error('resposta incompleta')
  return { scene: json.cena, options: options.sort(() => Math.random() - 0.5) }
}