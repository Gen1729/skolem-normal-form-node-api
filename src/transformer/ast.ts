// ASTのノード型定義（仮）
export type Term =
  | { type: 'Variable'; name: string }
  | { type: 'Constant'; name: string }
  | { type: 'Function'; name: string; args: Term[] };

export type Formula =
  | { type: 'Predicate'; name: string; args: Term[] }
  | { type: 'Not'; body: Formula }
  | { type: 'And'; left: Formula; right: Formula }
  | { type: 'Or'; left: Formula; right: Formula }
  | { type: 'Implies'; left: Formula; right: Formula }
  | { type: 'Equivalent'; left: Formula; right: Formula }
  | { type: 'Universal'; variable: string; body: Formula }
  | { type: 'Existential'; variable: string; body: Formula };