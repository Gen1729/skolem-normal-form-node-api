import nearley from 'nearley';
// @ts-ignore (ビルド前はgrammar.jsが存在しないため)
import grammar from './parser/grammar';
import { eliminateImplies } from './transformer/eliminateImplies';
import type { Formula } from './transformer/ast';

function parse(input: string) {
  const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar));
  parser.feed(input);
  return parser.results[0];
}

const testInput = "F1(x1) :: F2(x1)";
const parsedAst = parse(testInput) as Formula;

console.log("Input:", testInput);
console.log("AST:", JSON.stringify(parsedAst, null, 2));

const transformedAst = eliminateImplies(parsedAst);
console.log("Transformed AST:", JSON.stringify(transformedAst, null, 2));

