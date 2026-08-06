@{%
const { lexer } = require('./lexer');
%}

@lexer lexer

Main -> _ Formula _ {% d => d[1] %}

_ -> %ws:*

Formula -> EquivFormula {% d => d[0] %}

# 7. 同値 (::) - 最も結合度が弱い
EquivFormula -> 
ImpliesFormula 
  {% d => d[0] %}
| EquivFormula _ %equivalent _ ImpliesFormula
  {%
    d => ({
      type: "Equivalent",
      left: d[0],
      right: d[4]
    })
  %}

# 6. 含意 (->) - 右結合
ImpliesFormula -> 
OrFormula 
  {% d => d[0] %}
| OrFormula _ %implies _ ImpliesFormula
  {%
    d => ({
      type: "Implies",
      left: d[0],
      right: d[4]
    })
  %}

# 5. 論理和 (|) - 左結合
OrFormula -> 
AndFormula
  {% d => d[0] %}
| OrFormula _ %or _ AndFormula
  {%
    d => ({
      type: "Or",
      left: d[0],
      right: d[4]
    })
  %}

# 4. 論理積 (&) - 左結合
AndFormula -> 
QuantFormula
  {% d => d[0] %}
| AndFormula _ %and _ QuantFormula
  {%
    d => ({
      type: "And",
      left: d[0],
      right: d[4]
    })
  %}

# 3. 量化子 (A, E)
# ※ body には QuantFormula 自身だけでなく、括弧で囲まれた任意の式 (PrimaryFormula) も受け入れられます
QuantFormula -> 
NotFormula
  {% d => d[0] %}
| %forall _ %variable _ %dot _ QuantFormula
  {%
    d => ({
      type: "Universal",
      variable: d[2].value,
      body: d[6]
    })
  %}
| %exists _ %variable _ %dot _ QuantFormula
  {%
    d => ({
      type: "Existential",
      variable: d[2].value,
      body: d[6]
    })
  %}

# 2. 否定 (!)
NotFormula -> 
PrimaryFormula
  {% d => d[0] %}
| %not _ NotFormula
  {%
    d => ({
      type: "Not",
      body: d[2]
    })
  %}

# 1. 述語記号 / 括弧式 - 最も結合度が強い
PrimaryFormula -> 
Predicate
  {% d => d[0] %}
| %lparen _ Formula _ %rparen
  {% d => d[2] %}

Predicate ->
%predicate _ %lparen _ TermList _ %rparen 
  {%
    d => ({
      type: 'Predicate',
      name: d[0].value,
      args: d[4]
    })
  %}
| %predicate
  {%
    d => ({
      type: 'Predicate',
      name: d[0].value,
      args: []
    })
  %}

TermList -> 
Term
  {% d => [d[0]] %}
| Term _ %comma _ TermList 
  {% 
    d => [d[0], ...d[4]] 
  %}

Term ->
%variable
  {% 
    d => ({
      type: 'Variable',
      name: d[0].value
    })
  %}
| %constant
  {% 
    d => ({
      type: 'Constant',
      name: d[0].value
    })
  %}
| Function 
  {% d => d[0] %}

Function ->
%func _ %lparen _ TermList _ %rparen 
  {%
    d => ({
      type: 'Function',
      name: d[0].value,
      args: d[4]
    })
  %}