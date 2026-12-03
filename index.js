// membuat program hitung nilai max, min, average dengan perulangan
let n = [30, 70, 80, 60, 50];
let max = n[0];
let min = n[0];
let jumlah = 0;

for (let x = 0; x < n.length; x++) {
  if (n[x] > max) max = n[x];
  if (n[x] < min) min = n[x];
  jumlah += n[x];
}

console.log(
  "Max = " + max,
  ", Min = " + min,
  ", Average = " + jumlah / n.length,
);
