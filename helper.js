// Check prime
const isPrime = (num) => {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
};

// Fibonacci
exports.calcFibonacci = (n) => {
  let result = [0, 1];
  for (let i = 2; i <= n; i++) {
    result[i] = result[i - 1] + result[i - 2];
  }
  return result.slice(0, n);
};

// Prime filter
exports.calcPrime = (arr) => {
  return arr.filter((num) => isPrime(num));
};

// LCM
exports.calcLcm = (arr) => {
  const gcd = (a, b) => (!b ? a : gcd(b, a % b));
  const lcm = (a, b) => (a * b) / gcd(a, b);
  return arr.reduce((acc, num) => lcm(acc, num));
};

// HCF
exports.calcHcf = (arr) => {
  const gcd = (a, b) => (!b ? a : gcd(b, a % b));
  return arr.reduce((acc, num) => gcd(acc, num));
};
