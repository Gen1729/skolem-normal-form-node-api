// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

const { lexer } = require('./lexer');
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "main", "symbols": [(lexer.has("predicate") ? {type: "predicate"} : predicate), (lexer.has("lparen") ? {type: "lparen"} : lparen), (lexer.has("variable") ? {type: "variable"} : variable), (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess": 
        d => ({
          type: 'Predicate',
          name: d[0].value,
          args: [{ type: 'Variable', name: d[2].value }]
        })
        }
]
  , ParserStart: "main"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
