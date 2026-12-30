export function shuffle<T>(items: T[]) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function queue<T extends { id: string; options: string[] }>(pool: T[]) {
  if (!pool.length) throw Error("Kategori kosong");
  let deck: T[] = [],
    last = "";
  return () => {
    if (!deck.length) {
      deck = shuffle(pool);
      if (deck.length > 1 && deck[deck.length - 1].id === last)
        deck.unshift(deck.pop()!);
    }
    const q = deck.pop()!;
    last = q.id;
    return { ...q, options: shuffle(q.options) };
  };
}
