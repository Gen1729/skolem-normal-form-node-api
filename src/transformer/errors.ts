export type FormulaErrorCode =
  | 'PARSE_ERROR'
  | 'AMBIGUOUS_PARSE'
  | 'VARIABLE_LIMIT_EXCEEDED'
  | 'CONSTANT_LIMIT_EXCEEDED'
  | 'FUNCTION_LIMIT_EXCEEDED';

export class FormulaTransformError extends Error {
  readonly code: FormulaErrorCode;
  readonly stage: string;
  readonly details?: Record<string, unknown>;

  constructor(code: FormulaErrorCode, stage: string, message: string, details?: Record<string, unknown>) {
    super(message);
    this.name = 'FormulaTransformError';
    this.code = code;
    this.stage = stage;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export const createParseError = (message: string, details?: Record<string, unknown>) => {
  return new FormulaTransformError('PARSE_ERROR', 'parse', message, details);
};

export const createAmbiguousParseError = (resultCount: number) => {
  return new FormulaTransformError(
    'AMBIGUOUS_PARSE',
    'parse',
    `構文解析結果が ${resultCount} 件あり、一意に決められませんでした。`,
    { resultCount },
  );
};

export const createVariableLimitError = (stage: string, nextIndex: number) => {
  return new FormulaTransformError(
    'VARIABLE_LIMIT_EXCEEDED',
    stage,
    `変数 x1 から x99 までしか使えません。${nextIndex} 番目の変数が必要になりました。`,
    { nextIndex, limit: 99 },
  );
};

export const createConstantLimitError = (stage: string) => {
  return new FormulaTransformError(
    'CONSTANT_LIMIT_EXCEEDED',
    stage,
    '定数 a1 から a99 までしか使えません。スコーレム化に必要な定数が不足しました。',
    { limit: 99 },
  );
};

export const createFunctionLimitError = (stage: string) => {
  return new FormulaTransformError(
    'FUNCTION_LIMIT_EXCEEDED',
    stage,
    'スコーレム関数 f1 から f99 までしか使えません。スコーレム化に必要な関数が不足しました。',
    { limit: 99 },
  );
};