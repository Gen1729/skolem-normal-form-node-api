import nearley from 'nearley';
// @ts-ignore (build前はgrammar.jsが存在しないため)
// @ts-ignore (build前はgrammar.cjsが存在しないため)
import grammar from '../parser/grammar.cjs';
import { eliminateImplies } from '../transformer/eliminateImplies';
import { toNNF } from '../transformer/toNNF';
import { renameVariables } from '../transformer/renameVariables';
import { skolemize } from '../transformer/skolemize';
import { toPNF } from '../transformer/toPNF';
import { toCNF } from '../transformer/toCNF';
import { replaceVariables } from '../transformer/replaceVariables';
import { ASTtoString } from '../transformer/ASTtoString';
import { ASTtoLatex } from '../transformer/ASTtoLatex';
import { createAmbiguousParseError, createParseError, FormulaTransformError } from '../transformer/errors';
import type { Formula } from '../transformer/ast';

export type TransformationStep = {
  stage: string;
  formula: string;
  latex: string;
};

type ApiSuccessResponse = {
  ok: true;
  input: string;
  result: {
    skolemNormalForm: string;
    skolemNormalFormInLatex: string;
    steps: TransformationStep[];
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

export const transformFormula = (input: string): string => {
  const response = transformFormulaToResponse(input);
  if (!response.ok) {
    throw new FormulaTransformError(response.error.code as any, response.error.stage, response.error.message, response.error.details);
  }

  return response.result.skolemNormalForm;
};

export const transformFormulaToResponse = (input: string): ApiResponse => {
  try {
    const parsedAst = parse(input) as Formula;
    const steps: TransformationStep[] = [];

    steps.push({ stage: 'input', formula: ASTtoString(parsedAst), latex: ASTtoLatex(parsedAst)});

    const transformedAst1 = eliminateImplies(parsedAst);
    steps.push({ stage: 'eliminateImplies', formula: ASTtoString(transformedAst1), latex: ASTtoLatex(transformedAst1)});

    const transformedAst2 = toNNF(transformedAst1);
    steps.push({ stage: 'toNNF', formula: ASTtoString(transformedAst2), latex: ASTtoLatex(transformedAst2) });

    const transformedAst3 = renameVariables(transformedAst2);
    steps.push({ stage: 'renameVariables', formula: ASTtoString(transformedAst3), latex: ASTtoLatex(transformedAst3)});

    const transformedAst4 = skolemize(transformedAst3);
    steps.push({ stage: 'skolemize', formula: ASTtoString(transformedAst4), latex: ASTtoLatex(transformedAst4)});

    const transformedAst5 = toPNF(transformedAst4);
    steps.push({ stage: 'toPNF', formula: ASTtoString(transformedAst5), latex: ASTtoLatex(transformedAst5)});

    const transformedAst6 = toCNF(transformedAst5);
    steps.push({ stage: 'toCNF', formula: ASTtoString(transformedAst6), latex: ASTtoLatex(transformedAst6)});

    const transformedAst7 = replaceVariables(transformedAst6);
    steps.push({ stage: 'replaceVariables', formula: ASTtoString(transformedAst7), latex: ASTtoLatex(transformedAst7)});

    return {
      ok: true,
      input,
      result: {
        skolemNormalForm: ASTtoString(transformedAst7),
        skolemNormalFormInLatex: ASTtoLatex(transformedAst7),
        steps,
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
};