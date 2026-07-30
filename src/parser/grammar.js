// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

const { lexer } = require('./lexer');
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "Main", "symbols": ["_", "Formula", "_"], "postprocess": d => d[1]},
    {"name": "_$ebnf$1", "symbols": []},
    {"name": "_$ebnf$1", "symbols": ["_$ebnf$1", (lexer.has("ws") ? {type: "ws"} : ws)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "_", "symbols": ["_$ebnf$1"]},
    {"name": "Formula", "symbols": ["EquivFormula"], "postprocess": d => d[0]},
    {"name": "EquivFormula", "symbols": ["ImpliesFormula"], "postprocess": d => d[0]},
    {"name": "EquivFormula", "symbols": ["EquivFormula", "_", (lexer.has("equivalent") ? {type: "equivalent"} : equivalent), "_", "ImpliesFormula"], "postprocess": 
        d => ({
          type: "Equivalent",
          left: d[0],
          right: d[4]
        })
          },
    {"name": "ImpliesFormula", "symbols": ["OrFormula"], "postprocess": d => d[0]},
    {"name": "ImpliesFormula", "symbols": ["ImpliesFormula", "_", (lexer.has("implies") ? {type: "implies"} : implies), "_", "OrFormula"], "postprocess": 
        d => ({
          type: "Implies",
          left: d[0],
          right: d[4]
        })
          },
    {"name": "OrFormula", "symbols": ["AndFormula"], "postprocess": d => d[0]},
    {"name": "OrFormula", "symbols": ["OrFormula", "_", (lexer.has("or") ? {type: "or"} : or), "_", "AndFormula"], "postprocess": 
        d => ({
          type: "Or",
          left: d[0],
          right: d[4]
        })
          },
    {"name": "AndFormula", "symbols": ["QuantFormula"], "postprocess": d => d[0]},
    {"name": "AndFormula", "symbols": ["AndFormula", "_", (lexer.has("and") ? {type: "and"} : and), "_", "QuantFormula"], "postprocess": 
        d => ({
          type: "And",
          left: d[0],
          right: d[4]
        })
          },
    {"name": "QuantFormula", "symbols": ["NotFormula"], "postprocess": d => d[0]},
    {"name": "QuantFormula", "symbols": [(lexer.has("forall") ? {type: "forall"} : forall), "_", (lexer.has("variable") ? {type: "variable"} : variable), "_", (lexer.has("dot") ? {type: "dot"} : dot), "_", "QuantFormula"], "postprocess": 
        d => ({
          type: "Universal",
          variable: d[2].value,
          body: d[6]
        })
          },
    {"name": "QuantFormula", "symbols": [(lexer.has("exists") ? {type: "exists"} : exists), "_", (lexer.has("variable") ? {type: "variable"} : variable), "_", (lexer.has("dot") ? {type: "dot"} : dot), "_", "QuantFormula"], "postprocess": 
        d => ({
          type: "Existential",
          variable: d[2].value,
          body: d[6]
        })
          },
    {"name": "NotFormula", "symbols": ["PrimaryFormula"], "postprocess": d => d[0]},
    {"name": "NotFormula", "symbols": [(lexer.has("not") ? {type: "not"} : not), "_", "NotFormula"], "postprocess": 
        d => ({
          type: "Not",
          body: d[2]
        })
          },
    {"name": "PrimaryFormula", "symbols": ["Predicate"], "postprocess": d => d[0]},
    {"name": "PrimaryFormula", "symbols": [(lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "Formula", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess": d => d[2]},
    {"name": "Predicate", "symbols": [(lexer.has("predicate") ? {type: "predicate"} : predicate), "_", (lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "TermList", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess": 
        d => ({
          type: 'Predicate',
          name: d[0].value,
          args: d[4]
        })
        },
    {"name": "Predicate", "symbols": [(lexer.has("predicate") ? {type: "predicate"} : predicate)], "postprocess": 
        d => ({
          type: 'Predicate',
          name: d[0].value,
          args: []
        })
        },
    {"name": "TermList", "symbols": ["Term"], "postprocess":  
        d => [d[0]] 
          },
    {"name": "TermList", "symbols": ["Term", "_", (lexer.has("comma") ? {type: "comma"} : comma), "_", "TermList"], "postprocess":  
        d => [d[0], ...d[4]] 
          },
    {"name": "Term", "symbols": [(lexer.has("variable") ? {type: "variable"} : variable)], "postprocess": 
        d => ({ 
          type: 'Variable',
          name: d[0].value
        })
          },
    {"name": "Term", "symbols": [(lexer.has("constant") ? {type: "constant"} : constant)], "postprocess": 
        d => ({ 
          type: 'Constant',
          name: d[0].value
        })
          },
    {"name": "Term", "symbols": ["Function"], "postprocess": 
        d => d[0]
          },
    {"name": "Function", "symbols": [(lexer.has("func") ? {type: "func"} : func), "_", (lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "TermList", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen)], "postprocess": 
        d => ({
          type: 'Function',
          name: d[0].value,
          args: d[4]
        })
        }
]
  , ParserStart: "Main"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
