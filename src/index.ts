import nearley from 'nearley';
// @ts-ignore (ビルド前はgrammar.jsが存在しないため)
import grammar from './parser/grammar';
import { eliminateImplies } from './transformer/eliminateImplies';
import { toNNF } from './transformer/toNNF';
import { renameVariables } from './transformer/renameVariables';
import { skolemize } from './transformer/skolemize';
import { toPNF } from './transformer/toPNF';
import { toCNF } from './transformer/toCNF';
import { replaceVariables } from './transformer/replaceVariables';
import { ASTtoString } from './transformer/ASTtoString';
import type { Formula } from './transformer/ast';

function parse(input: string) {
  const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar));
  parser.feed(input);
  return parser.results[0];
}

const testInput = "Ex1.Ax2.F1(x1,x2) | F2(x1) -> Ex1.Ax3.F3(x1,x3)";
const parsedAst = parse(testInput) as Formula;

console.log("Input:", testInput);
//console.log("AST:", JSON.stringify(parsedAst, null, 2));

const transformedAst1 = eliminateImplies(parsedAst);
//console.log("Transformed AST1:", JSON.stringify(transformedAst1, null, 2));
const output1 = ASTtoString(transformedAst1);
console.log("output1:", output1);

const transformedAst2 = toNNF(transformedAst1);
//console.log("Transformed AST2:", JSON.stringify(transformedAst2, null, 2));
const output2 = ASTtoString(transformedAst2);
console.log("output2:", output2);

const transformedAst3 = renameVariables(transformedAst2);
//console.log("Transformed AST3:", JSON.stringify(transformedAst3, null, 2));
const output3 = ASTtoString(transformedAst3);
console.log("output3:", output3);

const transformedAst4 = skolemize(transformedAst3);
//console.log("Transformed AST4:", JSON.stringify(transformedAst4, null, 2));
const output4 = ASTtoString(transformedAst4);
console.log("output4:", output4);

const transformedAst5 = toPNF(transformedAst4);
//console.log("Transformed AST5:", JSON.stringify(transformedAst5, null, 2));
const output5 = ASTtoString(transformedAst5);
console.log("output5:", output5);

const transformedAst6 = toCNF(transformedAst5);
//console.log("Transformed AST6:", JSON.stringify(transformedAst6, null, 2));
const output6 = ASTtoString(transformedAst6);
console.log("output6:", output6);

const transformedAst7 = replaceVariables(transformedAst6);
//console.log("Transformed AST7:", JSON.stringify(transformedAst7, null, 2));
const output7 = ASTtoString(transformedAst7);
console.log("output7:", output7);