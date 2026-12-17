// A tiny module of our own. "export" makes a function visible to other files.
export function total(numbers) { return numbers.reduce((sum, n) => sum + n, 0); }
export function average(numbers) { return total(numbers) / numbers.length; }
export default function grade(mark) { return mark >= 90 ? "A+" : mark >= 75 ? "A" : mark >= 60 ? "B" : mark >= 40 ? "C" : "F"; }
