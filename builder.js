function atHour(h, m=0) { return `${m} ${h} * * *`; }
function everyMinutes(m) { return `*/${m} * * * *`; }
module.exports = { atHour, everyMinutes };
