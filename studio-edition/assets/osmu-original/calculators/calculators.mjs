const decimal = new Intl.NumberFormat('ko-KR', {maximumFractionDigits:2});
const show = (value, unit) => Number.isFinite(value) ? decimal.format(value) + unit : '산출 불가';
const ratio = (value, base, multiplier, unit) => show(base > 0 ? value / base * multiplier : NaN, unit);

export function calculate(tool, values) {
  switch (tool) {
    case 'roas': {
      const {revenue, cost} = values;
      return [ratio(revenue,cost,100,'%'), ratio(revenue,cost,1,'원')];
    }
    case 'break-even-roas': {
      const {price, cost, shipping, fee} = values;
      const margin = price - cost - shipping - price * fee / 100;
      return [ratio(price,margin,100,'%'), show(Math.max(0,margin),'원'), ratio(margin,price,100,'%')];
    }
    case 'ad-budget': {
      const {goals,cpc,rate,days} = values;
      const clicks = Math.ceil(goals * 100 / rate);
      const total = clicks * cpc;
      return [show(total,'원'), show(clicks,'회'), ratio(total,days,1,'원')];
    }
    case 'ad-metrics': {
      const {cost,views,clicks,actions} = values;
      return [ratio(cost,actions,1,'원'), ratio(clicks,views,100,'%'), ratio(cost,clicks,1,'원'),
              ratio(cost,views,1000,'원'), ratio(actions,clicks,100,'%')];
    }
    default: throw new Error('Unknown calculator');
  }
}

function mount(board) {
  const form = board.querySelector('form');
  const inputs = [...form.querySelectorAll('input')];
  const outputs = [...board.querySelectorAll('dd')];
  const status = board.querySelector('[data-status]');
  function update() {
    const invalid = inputs.find(input => !input.validity.valid || !Number.isFinite(input.valueAsNumber));
    for (const input of inputs) input.setAttribute('aria-invalid', String(!input.validity.valid));
    if (invalid) {
      outputs.forEach(output => { output.textContent = '—'; });
      const name = invalid.getAttribute('aria-label');
      const range = invalid.max ? invalid.min+'~'+invalid.max : invalid.min+' 이상';
      status.textContent = invalid.value === '' ? name+' 값을 입력해 주세요.' :
        name+'에 '+range+(invalid.step === '1' ? '의 정수' : '의 수')+'를 입력해 주세요.';
      return;
    }
    const values = Object.fromEntries(inputs.map(input => [input.name,input.valueAsNumber]));
    const results = calculate(board.dataset.calculator,values);
    outputs.forEach((output,i) => { output.textContent = results[i]; });
    status.textContent = board.dataset.calculator === 'break-even-roas' && results[0] === '산출 불가'
      ? '주문당 공헌이익이 0원 이하라 광고비를 회수할 수 없습니다.'
      : results.includes('산출 불가') ? '분모가 0인 지표는 산출할 수 없습니다.' : '';
  }
  form.addEventListener('input', update);
  form.addEventListener('reset', () => queueMicrotask(update));
  form.addEventListener('submit', event => {event.preventDefault();update();});
  update();
}

const mounted = new WeakSet();
export function mountCalculators(root) {
  root.querySelectorAll('[data-calculator]').forEach(board => {
    if (!mounted.has(board)) { mount(board); mounted.add(board); }
  });
}
if (typeof document !== 'undefined') mountCalculators(document);
