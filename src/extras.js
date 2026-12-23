const ITEMS = ['Tocha', 'Pão', 'Corda', 'Saco de sal', 'Espelho', 'Cantil de água', 'Flauta', 'Alavanca de ferro', 'Livro de histórias', 'Vela', 'Moedas', 'Espada']
export const offer = (owned) =>
  ITEMS.filter((i) => !owned.includes(i)).sort(() => Math.random() - 0.5).slice(0, 3)
// cada morte além dos poupados deixa os monstros mais hostis (até +3)
export const hostility = (run) => Math.min(3, Math.max(0, run.slain - run.spared))