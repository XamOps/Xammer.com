import { Fragment } from 'react';
import { Link } from 'react-router-dom';

/*
 * Tiny inline formatter for content data files.
 * Supports **bold** and [link text](/internal-or-https-url) — nothing else,
 * so paragraph strings stay plain prose that is easy to edit.
 */
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

const renderToken = (token, key) => {
  if (token.startsWith('**')) {
    return <strong key={key}>{token.slice(2, -2)}</strong>;
  }
  const match = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
  if (match) {
    const [, text, href] = match;
    if (/^https?:\/\//.test(href)) {
      return <a key={key} href={href} target="_blank" rel="noopener noreferrer">{text}</a>;
    }
    return <Link key={key} to={href}>{text}</Link>;
  }
  return <Fragment key={key}>{token}</Fragment>;
};

const RichText = ({ text }) => (
  <>{text.split(TOKEN).filter(Boolean).map((part, i) => renderToken(part, i))}</>
);

/* Plain-text version for meta tags / JSON-LD. */
export const toPlainText = (text) =>
  text.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export default RichText;
