import * as fs from 'fs'

// Longest palindromic substring length for every input line.
// Manacher radii in the odd/even formulation: d[i] reuses the mirror
// centre inside the rightmost palindrome found so far, so the scan
// stays linear even on a line of one repeated character. Characters
// compare as UTF-16 code units, so nothing outside Latin-1 can alias.
function longestSpan(s: string): number {
  const n = s.length
  if (n < 2) return n
  const d = new Int32Array(n)
  let best = 1
  // Odd lengths: d[i] = radius count, palindrome s[i-d[i]+1 .. i+d[i]-1].
  let lo = 0
  let hi = -1
  for (let i = 0; i < n; i++) {
    let k = i > hi ? 1 : Math.min(d[lo + hi - i], hi - i + 1)
    while (i - k >= 0 && i + k < n && s[i - k] === s[i + k]) k++
    d[i] = k
    if (i + k - 1 > hi) { lo = i - k + 1; hi = i + k - 1 }
    if (2 * k - 1 > best) best = 2 * k - 1
  }
  if (best === n) return n
  // Even lengths: d[i] = radius, palindrome s[i-d[i] .. i+d[i]-1].
  lo = 0
  hi = -1
  for (let i = 0; i < n; i++) {
    let k = i > hi ? 0 : Math.min(d[lo + hi - i + 1], hi - i + 1)
    while (i - k - 1 >= 0 && i + k < n && s[i - k - 1] === s[i + k]) k++
    d[i] = k
    if (i + k - 1 > hi) { lo = i - k; hi = i + k - 1 }
    if (2 * k > best) best = 2 * k
  }
  return best
}

const [file] = fs.readdirSync('/input')
const body = fs.readFileSync('/input/' + file, 'utf8')
const rows = body === '' ? [] : body.replace(/\n$/, '').split('\n')
const out = rows.map((row) => longestSpan(row)).join('\n')
fs.writeFileSync('/output/' + file.slice(0, -2) + 'out', out + '\n')
