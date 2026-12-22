import * as f from 'fs'

// Longest palindromic substring length per line, Manacher's algorithm:
// one linear pass over the line with separators interleaved, tracking
// the rightmost reach so each centre starts from its mirror's radius.
function longest(s: string): number {
  const n = s.length
  if (n < 2) return n
  // t = # s0 # s1 # ... # sn-1 #  (length 2n+1); radii in t map back
  // to palindrome lengths in s directly.
  const t = new Uint8Array(2 * n + 1)
  for (let i = 0; i < n; i++) t[2 * i + 1] = s.charCodeAt(i)
  const rad = new Int32Array(2 * n + 1)
  let centre = 0, reach = 0, best = 1
  for (let i = 0; i < t.length; i++) {
    let k = i < reach ? Math.min(rad[2 * centre - i], reach - i) : 0
    while (i - k - 1 >= 0 && i + k + 1 < t.length &&
           t[i - k - 1] === t[i + k + 1]) k++
    rad[i] = k
    if (i + k > reach) { centre = i; reach = i + k }
    if (k > best) best = k
    if (best === n) break // whole line is a palindrome; cannot improve
  }
  return best
}

const name = f.readdirSync('/input')[0]
const text = f.readFileSync('/input/' + name, 'utf8')
const lines = text.split('\n')
if (lines[lines.length - 1] === '') lines.pop()
const answers = lines.map((line) => longest(line))
f.writeFileSync('/output/' + name.slice(0, -2) + 'out',
                answers.join('\n') + '\n')
