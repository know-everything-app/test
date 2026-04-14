import { renderSummary } from './render-summary';

export function greet(name: string): string {
  return `hello, ${name}`;
}

console.log(greet('public-pr-page'));
console.log(renderSummary());
