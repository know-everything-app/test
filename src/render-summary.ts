import { demoPullRequest } from './demo-data';

export function renderSummary(): string {
  return `${demoPullRequest.title} by ${demoPullRequest.author}`;
}
