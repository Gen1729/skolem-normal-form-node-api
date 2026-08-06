import nearley from 'nearley';
// @ts-ignore (ビルド前はgrammar.jsが存在しないため)
// @ts-ignore (ビルド前はgrammar.cjsが存在しないため)
import grammar from './parser/grammar.cjs';
import { eliminateImplies } from './transformer/eliminateImplies';
import { toNNF } from './transformer/toNNF';
import { renameVariables } from './transformer/renameVariables';
import { skolemize } from './transformer/skolemize';
import { toPNF } from './transformer/toPNF';
import { toCNF } from './transformer/toCNF';
import { replaceVariables } from './transformer/replaceVariables';
import { ASTtoString } from './transformer/ASTtoString';
import { createAmbiguousParseError, createParseError, FormulaTransformError } from './transformer/errors';
import type { Formula } from './transformer/ast';

declare const process: { argv: string[]; exitCode?: number };

type ApiSuccessResponse = {
  ok: true;
  input: string;
  result: {
    skolemNormalForm: string;
  };
};

type ApiErrorResponse = {
  ok: false;
  input: string;
  error: {
    code: string;
    stage: string;
    message: string;
    details?: Record<string, unknown>;
  };
};

export type ApiResponse = ApiSuccessResponse | ApiErrorResponse;

function parse(input: string) {
  const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar as any));

  try {
    parser.feed(input);
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    throw createParseError(`構文解析に失敗しました: ${message}`, { input });
  }

  if (parser.results.length === 0) {
    throw createParseError('構文解析結果が得られませんでした。入力が文法に一致しているか確認してください。', { input });
  }

  if (parser.results.length > 1) {
    throw createAmbiguousParseError(parser.results.length);
  }

  return parser.results[0];
}

export const transformFormula = (input: string) : string => {
  const parsedAst = parse(input) as Formula;

  const transformedAst1 = eliminateImplies(parsedAst);
  const transformedAst2 = toNNF(transformedAst1);
  const transformedAst3 = renameVariables(transformedAst2);
  const transformedAst4 = skolemize(transformedAst3);
  const transformedAst5 = toPNF(transformedAst4);
  const transformedAst6 = toCNF(transformedAst5);
  const transformedAst7 = replaceVariables(transformedAst6);

  return ASTtoString(transformedAst7);
}

export const transformFormulaToResponse = (input: string) : ApiResponse => {
  try {
    return {
      ok: true,
      input,
      result: {
        skolemNormalForm: transformFormula(input),
      },
    };
  } catch (error) {
    if (error instanceof FormulaTransformError) {
      return {
        ok: false,
        input,
        error: {
          code: error.code,
          stage: error.stage,
          message: error.message,
          details: error.details,
        },
      };
    }

    const message = error instanceof Error ? error.message : String(error);
    return {
      ok: false,
      input,
      error: {
        code: 'INTERNAL_ERROR',
        stage: 'unknown',
        message,
      },
    };
  }
}

const testInput = "Ex1.Ax2.F1(x1,x2) | F2(x1) -> Ex1.Ax3.F3(x1,x3)";

if (process.argv[1]?.endsWith('index.ts') || process.argv[1]?.endsWith('index.js')) {
  try {
    console.log(JSON.stringify(transformFormulaToResponse(testInput), null, 2));
  } catch (error) {
    if (error instanceof FormulaTransformError) {
      console.log(JSON.stringify({
        ok: false,
        input: testInput,
        error: {
          code: error.code,
          stage: error.stage,
          message: error.message,
          details: error.details,
        },
      }, null, 2));
    } else {
      const message = error instanceof Error ? error.message : String(error);
      console.log(JSON.stringify({
        ok: false,
        input: testInput,
        error: {
          code: 'INTERNAL_ERROR',
          stage: 'unknown',
          message,
        },
      }, null, 2));
    }
    process.exitCode = 1;
  }
}