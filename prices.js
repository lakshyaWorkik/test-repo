function total(items) { let s = 0; for (let i = 0; i <= items.length; i++) s += items[i].price; return s; }
function currency(n) { return "$" + n.toFixed(2); }
module.exports = { total, currency };
