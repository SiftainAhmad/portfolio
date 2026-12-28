// Dollars per million tokens, illustrative.
const PRICE = { fresh: 3, cached: 0.3, output: 15 };

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const money = (x: number) => '$' + x.toFixed(x < 10 ? 2 : 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

function update() {
  const input = Number(el<HTMLInputElement>('inTok').value);
  const cache = Number(el<HTMLInputElement>('cache').value) / 100;
  let output = Number(el<HTMLInputElement>('outTok').value);
  if (el<HTMLInputElement>('slim').checked) output = Math.round(output * 0.55);

  // Tokens per request x 1,000 requests / 1,000,000 = tokens / 1,000.
  const costs = [
    (input * (1 - cache) * PRICE.fresh) / 1000,
    (input * cache * PRICE.cached) / 1000,
    (output * PRICE.output) / 1000,
  ];
  const total = costs.reduce((a, b) => a + b, 0);

  el('oIn').textContent = `${input.toLocaleString('en-US')} tokens`;
  el('oCache').textContent = `${Math.round(cache * 100)}%`;
  el('oOut').textContent = `${output.toLocaleString('en-US')} tokens`;
  el('total').textContent = money(total);
  costs.forEach((c, i) => {
    const share = (c / total) * 100;
    el(`s${i + 1}`).style.width = `${share}%`;
    el(`l${i + 1}`).textContent = `${money(c)} · ${Math.round(share)}%`;
  });
}

const bill = el('bill');
bill.addEventListener('input', update);
bill.addEventListener('change', () => window.umami?.track('bill-widget-used'), { once: true });
update();
