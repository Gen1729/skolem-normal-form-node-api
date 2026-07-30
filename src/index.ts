import nearley from 'nearley';
// @ts-ignore (ビルド前はgrammar.jsが存在しないため)
import grammar from './parser/grammar';

function parse(input: string) {
  const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar));
  parser.feed(input);
  return parser.results[0];
}

const testInput = "Ax1. Ex2. (F1(x1, x2) -> !F2(a1))";
console.log("Input:", testInput);
console.log("AST:", JSON.stringify(parse(testInput), null, 2));