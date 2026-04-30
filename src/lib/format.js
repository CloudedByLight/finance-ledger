const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function fmtCurrency(n) {
  return usd.format(Math.abs(n));
}

export function currencyParts(n) {
  const fixed = Math.abs(n).toFixed(2);
  const [whole, cents] = fixed.split('.');
  const wholeWithCommas = Number(whole).toLocaleString('en-US');
  return { whole: wholeWithCommas, cents };
}

export function fmtMastheadDate(date = new Date()) {
  return date
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
    .toUpperCase();
}

export function fmtIssueLine(date = new Date()) {
  const issueNo = String(date.getMonth() + 1).padStart(2, '0');
  const roman = toRoman(date.getFullYear());
  return `No. ${issueNo} · Vol. ${roman}`;
}

function toRoman(num) {
  const map = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let result = '';
  let n = num;
  for (const [val, sym] of map) {
    while (n >= val) {
      result += sym;
      n -= val;
    }
  }
  return result;
}
