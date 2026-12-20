export function add(a, b) {
  return a + b;
}

export function divide(a, b) {
  // Intentional edge case for RepoHive bot testing: no zero-division guard
  return a / b;
}

export function average(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) return 0;
  return numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
}
