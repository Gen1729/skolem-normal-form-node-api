import moo from 'moo';

export const lexer = moo.compile({
  ws: { match: /[ \t\n\r]+/, lineBreaks: true },
  variable: /x[1-9][0-9]?/,
  constant: /a[1-9][0-9]?/,
  function: /f[1-9][0-9]?/,
  predicate: /F[1-9][0-9]?/,
  forall: 'A',
  exists: 'E',
  dot: '.',
  comma: ',',
  lparen: '(',
  rparen: ')',
  not: '!',
  and: '&',
  or: '|',
  implies: '->',
  equivalent: '::',
});