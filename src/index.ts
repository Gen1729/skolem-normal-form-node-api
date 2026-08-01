import nearley from 'nearley';
// @ts-ignore (ビルド前はgrammar.jsが存在しないため)
import grammar from './parser/grammar';
import { eliminateImplies } from './transformer/eliminateImplies';
import { toNNF } from './transformer/toNNF';
import { renameVariables } from './transformer/renameVariables';
import { skolemize } from './transformer/skolemize';
import { toPNF } from './transformer/toPNF';
import { toCNF } from './transformer/toCNF';
import type { Formula } from './transformer/ast';

function parse(input: string) {
  const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar));
  parser.feed(input);
  return parser.results[0];
}

const testInput = "Ax1. (F1(a1) | (F2(a2) & !F3(a3)))";
const parsedAst = parse(testInput) as Formula;

console.log("Input:", testInput);
console.log("AST:", JSON.stringify(parsedAst, null, 2));

const transformedAst1 = eliminateImplies(parsedAst);
console.log("Transformed AST1:", JSON.stringify(transformedAst1, null, 2));

const transformedAst2 = toNNF(transformedAst1);
console.log("Transformed AST2:", JSON.stringify(transformedAst2, null, 2));

const transformedAst3 = renameVariables(transformedAst2);
console.log("Transformed AST3:", JSON.stringify(transformedAst3, null, 2));

const transformedAst4 = skolemize(transformedAst3);
console.log("Transformed AST4:", JSON.stringify(transformedAst4, null, 2));

const transformedAst5 = toPNF(transformedAst4);
console.log("Transformed AST5:", JSON.stringify(transformedAst5, null, 2));

const transformedAst6 = toCNF(transformedAst5);
console.log("Transformed AST6:", JSON.stringify(transformedAst6, null, 2));