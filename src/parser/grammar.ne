@{%
const { lexer } = require('./lexer');
%}

@lexer lexer

main -> %predicate %lparen %variable %rparen {%
  d => ({
    type: 'Predicate',
    name: d[0].value,
    args: [{ type: 'Variable', name: d[2].value }]
  })
%}

