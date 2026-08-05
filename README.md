# スコーレム標準形変形API

## 使用技術

node.js

### 使用したnpmパッケージ

moo

nearley

## 返却形式

このAPIは、入力式を受け取ってスコーレム標準形へ変換した結果を JSON で返します。成功時と失敗時で同じルート構造を使い、呼び出し側が `ok` だけで分岐できるようにしています。

### 成功レスポンス

```json
{
	"ok": true,
	"input": "Ex1.Ax2.F1(x1,x2) | F2(x1) -> Ex1.Ax3.F3(x1,x3)",
	"result": {
		"skolemNormalForm": "Ax1.Ax2.Ax3.Ax4.( ( !F1(x1, f1(x1)) | F3(a1, x2) ) & ( !F2(x3) | F3(a1, x4) ) )"
	}
}
```

### エラーレスポンス

```json
{
	"ok": false,
	"input": "Ex100.Ax1.F1(x1)",
	"error": {
		"code": "PARSE_ERROR",
		"stage": "parse",
		"message": "構文解析に失敗しました: ...",
		"details": {
			"input": "Ex100.Ax1.F1(x1)"
		}
	}
}
```

`ok` が `false` の場合は `error.code` を見て原因を判定します。内部的には以下のコードを返します。

### エラーコード

- `PARSE_ERROR`
	- nearley による構文解析に失敗した場合。
	- 文法に一致しない入力や、lexer が認識できないトークンが含まれると発生します。
- `AMBIGUOUS_PARSE`
	- nearley の解析結果が複数出て、一意に構文木を決められない場合。
- `VARIABLE_LIMIT_EXCEEDED`
	- 変数 `x1` から `x99` までを使い切った場合。
	- `renameVariables` と `replaceVariables` の両方で発生します。
- `CONSTANT_LIMIT_EXCEEDED`
	- スコーレム化に必要な定数 `a1` から `a99` までを使い切った場合。
- `FUNCTION_LIMIT_EXCEEDED`
	- スコーレム化に必要な関数 `f1` から `f99` までを使い切った場合。
- `INTERNAL_ERROR`
	- 想定外の例外が発生した場合。

`stage` はどの変換段階で失敗したかを示します。たとえば `parse`、`renameVariables`、`removeExistentialInTerm`、`replaceVariables` などが入ります。

## 出力の使い方

CLI 実行では JSON を標準出力に出します。API 利用側はこの JSON をそのままレスポンスとして返すか、`ok` を見て処理を分岐できます。

### 実行例

```bash
npm run dev
```

## エンドポイント例

`transformFormulaToResponse` を使えば、Express と Fastify のどちらでも同じ JSON 仕様をそのまま返せます。入力は `formula` を含む JSON ボディを想定しています。

### Express

```ts
import express from 'express';
import { transformFormulaToResponse } from './src/index';

const app = express();

app.use(express.json());

app.post('/api/skolemize', (req, res) => {
	const formula = req.body?.formula;

	if (typeof formula !== 'string' || formula.trim() === '') {
		return res.status(400).json({
			ok: false,
			input: formula ?? '',
			error: {
				code: 'INVALID_REQUEST',
				stage: 'request',
				message: 'formula を文字列で指定してください。',
			},
		});
	}

	const response = transformFormulaToResponse(formula);
	return res.status(response.ok ? 200 : 400).json(response);
});

app.listen(3000);
```

### Fastify

```ts
import Fastify from 'fastify';
import { transformFormulaToResponse } from './src/index';

const fastify = Fastify();

fastify.post('/api/skolemize', async (request, reply) => {
	const body = request.body as { formula?: string } | undefined;
	const formula = body?.formula;

	if (typeof formula !== 'string' || formula.trim() === '') {
		return reply.code(400).send({
			ok: false,
			input: formula ?? '',
			error: {
				code: 'INVALID_REQUEST',
				stage: 'request',
				message: 'formula を文字列で指定してください。',
			},
		});
	}

	const response = transformFormulaToResponse(formula);
	return reply.code(response.ok ? 200 : 400).send(response);
});

fastify.listen({ port: 3000 });
```

### 補足

- 成功時も失敗時も同じ JSON 形式なので、クライアントは `ok` のみで分岐できます。
- 失敗時の `error.code` は `PARSE_ERROR`、`AMBIGUOUS_PARSE`、`VARIABLE_LIMIT_EXCEEDED`、`CONSTANT_LIMIT_EXCEEDED`、`FUNCTION_LIMIT_EXCEEDED`、`INTERNAL_ERROR` を想定しています。
- 既存の `src/index.ts` は直接実行時のサンプル出力を残していますが、他ファイルから import した場合はサンプルは実行されません。

### 返却仕様のポイント

- 成功時は `result.skolemNormalForm` に変換後の式を入れます。
- 失敗時は `error.code` と `error.stage` を必ず入れます。
- `details` は必要な場合のみ含めます。
- 既存の変換順序は `eliminateImplies -> toNNF -> renameVariables -> skolemize -> toPNF -> toCNF -> replaceVariables` のままです。