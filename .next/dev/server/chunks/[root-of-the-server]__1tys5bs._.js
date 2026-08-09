module.exports = [
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[project]/src/app/api/skolemize/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$skolem$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/skolem.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            input: '',
            error: {
                code: 'INVALID_JSON',
                stage: 'request',
                message: 'JSON の解析に失敗しました。'
            }
        }, {
            status: 400
        });
    }
    const formula = typeof body === 'object' && body !== null ? body.formula : undefined;
    if (typeof formula !== 'string' || formula.trim() === '') {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            ok: false,
            input: formula ?? '',
            error: {
                code: 'INVALID_REQUEST',
                stage: 'request',
                message: 'formula を文字列で指定してください。'
            }
        }, {
            status: 400
        });
    }
    const response = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$skolem$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["transformFormulaToResponse"])(formula);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(response, {
        status: response.ok ? 200 : 400
    });
}
}),
"[project]/src/lib/skolem.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "transformFormula",
    ()=>transformFormula,
    "transformFormulaToResponse",
    ()=>transformFormulaToResponse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nearley$2f$lib$2f$nearley$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/nearley/lib/nearley.js [app-route] (ecmascript)");
// @ts-ignore (build前はgrammar.jsが存在しないため)
// @ts-ignore (build前はgrammar.cjsが存在しないため)
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2f$grammar$2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/parser/grammar.cjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$eliminateImplies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/eliminateImplies.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$toNNF$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/toNNF.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$renameVariables$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/renameVariables.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$skolemize$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/skolemize.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$toPNF$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/toPNF.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$toCNF$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/toCNF.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$replaceVariables$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/replaceVariables.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/ASTtoString.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/ASTtoLatex.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/errors.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
function parse(input) {
    const parser = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nearley$2f$lib$2f$nearley$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].Parser(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nearley$2f$lib$2f$nearley$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].Grammar.fromCompiled(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$parser$2f$grammar$2e$cjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"]));
    try {
        parser.feed(input);
    } catch (cause) {
        const message = cause instanceof Error ? cause.message : String(cause);
        throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createParseError"])(`構文解析に失敗しました: ${message}`, {
            input
        });
    }
    if (parser.results.length === 0) {
        throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createParseError"])('構文解析結果が得られませんでした。入力が文法に一致しているか確認してください。', {
            input
        });
    }
    if (parser.results.length > 1) {
        throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createAmbiguousParseError"])(parser.results.length);
    }
    return parser.results[0];
}
const transformFormula = (input)=>{
    const response = transformFormulaToResponse(input);
    if (!response.ok) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FormulaTransformError"](response.error.code, response.error.stage, response.error.message, response.error.details);
    }
    return response.result.skolemNormalForm;
};
const transformFormulaToResponse = (input)=>{
    try {
        const parsedAst = parse(input);
        const steps = [];
        steps.push({
            stage: 'input',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(parsedAst),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(parsedAst)
        });
        const transformedAst1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$eliminateImplies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["eliminateImplies"])(parsedAst);
        steps.push({
            stage: 'eliminateImplies',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst1),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst1)
        });
        const transformedAst2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$toNNF$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toNNF"])(transformedAst1);
        steps.push({
            stage: 'toNNF',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst2),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst2)
        });
        const transformedAst3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$renameVariables$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["renameVariables"])(transformedAst2);
        steps.push({
            stage: 'renameVariables',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst3),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst3)
        });
        const transformedAst4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$skolemize$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["skolemize"])(transformedAst3);
        steps.push({
            stage: 'skolemize',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst4),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst4)
        });
        const transformedAst5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$toPNF$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toPNF"])(transformedAst4);
        steps.push({
            stage: 'toPNF',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst5),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst5)
        });
        const transformedAst6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$toCNF$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toCNF"])(transformedAst5);
        steps.push({
            stage: 'toCNF',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst6),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst6)
        });
        const transformedAst7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$replaceVariables$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["replaceVariables"])(transformedAst6);
        steps.push({
            stage: 'replaceVariables',
            formula: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst7),
            latex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst7)
        });
        return {
            ok: true,
            input,
            result: {
                skolemNormalForm: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoString$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoString"])(transformedAst7),
                skolemNormalFormInLatex: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$ASTtoLatex$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ASTtoLatex"])(transformedAst7),
                steps
            }
        };
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FormulaTransformError"]) {
            return {
                ok: false,
                input,
                error: {
                    code: error.code,
                    stage: error.stage,
                    message: error.message,
                    details: error.details
                }
            };
        }
        const message = error instanceof Error ? error.message : String(error);
        return {
            ok: false,
            input,
            error: {
                code: 'INTERNAL_ERROR',
                stage: 'unknown',
                message
            }
        };
    }
};
}),
"[project]/src/parser/grammar.cjs [app-route] (ecmascript)", ((__turbopack_context__, module, exports) => {

// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function() {
    function id(x) {
        return x[0];
    }
    const { lexer } = __turbopack_context__.r("[project]/src/parser/lexer.ts [app-route] (ecmascript)");
    var grammar = {
        Lexer: lexer,
        ParserRules: [
            {
                "name": "Main",
                "symbols": [
                    "_",
                    "Formula",
                    "_"
                ],
                "postprocess": (d)=>d[1]
            },
            {
                "name": "_$ebnf$1",
                "symbols": []
            },
            {
                "name": "_$ebnf$1",
                "symbols": [
                    "_$ebnf$1",
                    lexer.has("ws") ? {
                        type: "ws"
                    } : ws
                ],
                "postprocess": function arrpush(d) {
                    return d[0].concat([
                        d[1]
                    ]);
                }
            },
            {
                "name": "_",
                "symbols": [
                    "_$ebnf$1"
                ]
            },
            {
                "name": "Formula",
                "symbols": [
                    "EquivFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "EquivFormula",
                "symbols": [
                    "ImpliesFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "EquivFormula",
                "symbols": [
                    "EquivFormula",
                    "_",
                    lexer.has("equivalent") ? {
                        type: "equivalent"
                    } : equivalent,
                    "_",
                    "ImpliesFormula"
                ],
                "postprocess": (d)=>({
                        type: "Equivalent",
                        left: d[0],
                        right: d[4]
                    })
            },
            {
                "name": "ImpliesFormula",
                "symbols": [
                    "OrFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "ImpliesFormula",
                "symbols": [
                    "OrFormula",
                    "_",
                    lexer.has("implies") ? {
                        type: "implies"
                    } : implies,
                    "_",
                    "ImpliesFormula"
                ],
                "postprocess": (d)=>({
                        type: "Implies",
                        left: d[0],
                        right: d[4]
                    })
            },
            {
                "name": "OrFormula",
                "symbols": [
                    "AndFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "OrFormula",
                "symbols": [
                    "OrFormula",
                    "_",
                    lexer.has("or") ? {
                        type: "or"
                    } : or,
                    "_",
                    "AndFormula"
                ],
                "postprocess": (d)=>({
                        type: "Or",
                        left: d[0],
                        right: d[4]
                    })
            },
            {
                "name": "AndFormula",
                "symbols": [
                    "QuantFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "AndFormula",
                "symbols": [
                    "AndFormula",
                    "_",
                    lexer.has("and") ? {
                        type: "and"
                    } : and,
                    "_",
                    "QuantFormula"
                ],
                "postprocess": (d)=>({
                        type: "And",
                        left: d[0],
                        right: d[4]
                    })
            },
            {
                "name": "QuantFormula",
                "symbols": [
                    "NotFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "QuantFormula",
                "symbols": [
                    lexer.has("forall") ? {
                        type: "forall"
                    } : forall,
                    "_",
                    lexer.has("variable") ? {
                        type: "variable"
                    } : variable,
                    "_",
                    lexer.has("dot") ? {
                        type: "dot"
                    } : dot,
                    "_",
                    "QuantFormula"
                ],
                "postprocess": (d)=>({
                        type: "Universal",
                        variable: d[2].value,
                        body: d[6]
                    })
            },
            {
                "name": "QuantFormula",
                "symbols": [
                    lexer.has("exists") ? {
                        type: "exists"
                    } : exists,
                    "_",
                    lexer.has("variable") ? {
                        type: "variable"
                    } : variable,
                    "_",
                    lexer.has("dot") ? {
                        type: "dot"
                    } : dot,
                    "_",
                    "QuantFormula"
                ],
                "postprocess": (d)=>({
                        type: "Existential",
                        variable: d[2].value,
                        body: d[6]
                    })
            },
            {
                "name": "NotFormula",
                "symbols": [
                    "PrimaryFormula"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "NotFormula",
                "symbols": [
                    lexer.has("not") ? {
                        type: "not"
                    } : not,
                    "_",
                    "NotFormula"
                ],
                "postprocess": (d)=>({
                        type: "Not",
                        body: d[2]
                    })
            },
            {
                "name": "PrimaryFormula",
                "symbols": [
                    "Predicate"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "PrimaryFormula",
                "symbols": [
                    lexer.has("lparen") ? {
                        type: "lparen"
                    } : lparen,
                    "_",
                    "Formula",
                    "_",
                    lexer.has("rparen") ? {
                        type: "rparen"
                    } : rparen
                ],
                "postprocess": (d)=>d[2]
            },
            {
                "name": "Predicate",
                "symbols": [
                    lexer.has("predicate") ? {
                        type: "predicate"
                    } : predicate,
                    "_",
                    lexer.has("lparen") ? {
                        type: "lparen"
                    } : lparen,
                    "_",
                    "TermList",
                    "_",
                    lexer.has("rparen") ? {
                        type: "rparen"
                    } : rparen
                ],
                "postprocess": (d)=>({
                        type: 'Predicate',
                        name: d[0].value,
                        args: d[4]
                    })
            },
            {
                "name": "Predicate",
                "symbols": [
                    lexer.has("predicate") ? {
                        type: "predicate"
                    } : predicate
                ],
                "postprocess": (d)=>({
                        type: 'Predicate',
                        name: d[0].value,
                        args: []
                    })
            },
            {
                "name": "TermList",
                "symbols": [
                    "Term"
                ],
                "postprocess": (d)=>[
                        d[0]
                    ]
            },
            {
                "name": "TermList",
                "symbols": [
                    "Term",
                    "_",
                    lexer.has("comma") ? {
                        type: "comma"
                    } : comma,
                    "_",
                    "TermList"
                ],
                "postprocess": (d)=>[
                        d[0],
                        ...d[4]
                    ]
            },
            {
                "name": "Term",
                "symbols": [
                    lexer.has("variable") ? {
                        type: "variable"
                    } : variable
                ],
                "postprocess": (d)=>({
                        type: 'Variable',
                        name: d[0].value
                    })
            },
            {
                "name": "Term",
                "symbols": [
                    lexer.has("constant") ? {
                        type: "constant"
                    } : constant
                ],
                "postprocess": (d)=>({
                        type: 'Constant',
                        name: d[0].value
                    })
            },
            {
                "name": "Term",
                "symbols": [
                    "Function"
                ],
                "postprocess": (d)=>d[0]
            },
            {
                "name": "Function",
                "symbols": [
                    lexer.has("func") ? {
                        type: "func"
                    } : func,
                    "_",
                    lexer.has("lparen") ? {
                        type: "lparen"
                    } : lparen,
                    "_",
                    "TermList",
                    "_",
                    lexer.has("rparen") ? {
                        type: "rparen"
                    } : rparen
                ],
                "postprocess": (d)=>({
                        type: 'Function',
                        name: d[0].value,
                        args: d[4]
                    })
            }
        ],
        ParserStart: "Main"
    };
    if (("TURBOPACK compile-time value", "object") !== 'undefined' && typeof module.exports !== 'undefined') {
        module.exports = grammar;
    } else {
        window.grammar = grammar;
    }
})();
}),
"[project]/src/parser/lexer.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "lexer",
    ()=>lexer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$moo$2f$moo$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/moo/moo.js [app-route] (ecmascript)");
;
const lexer = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$moo$2f$moo$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compile({
    ws: {
        match: /[ \t\n\r]+/,
        lineBreaks: true
    },
    variable: /x[1-9][0-9]?/,
    constant: /a[1-9][0-9]?/,
    func: /f[1-9][0-9]?/,
    predicate: /F[1-9][0-9]?/,
    forall: 'A',
    exists: 'E',
    dot: '.',
    comma: ',',
    lparen: '(',
    rparen: ')',
    not: '!',
    and: '&',
    or: '|',
    implies: '->',
    equivalent: '::'
});
}),
"[project]/src/transformer/ASTtoLatex.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ASTtoLatex",
    ()=>ASTtoLatex,
    "ASTtoLatexInTerm",
    ()=>ASTtoLatexInTerm,
    "priority",
    ()=>priority
]);
const priority = (s)=>{
    switch(s){
        case 'Equivalent':
            return 7;
        case 'Implies':
            return 6;
        case 'Or':
            return 5;
        case 'And':
            return 4;
        case 'Universal':
            return 3;
        case 'Existential':
            return 3;
        case 'Not':
            return 2;
        case 'Predicate':
            return 1;
        default:
            return 0;
    }
};
const ASTtoLatex = (formula)=>{
    switch(formula.type){
        case 'Equivalent':
            {
                let leftString = ASTtoLatex(formula.left);
                if (priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `\\lparen ${leftString} \\rparen`;
                }
                let rightString = ASTtoLatex(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `\\lparen ${rightString} \\rparen`;
                }
                return `${leftString} \\equiv ${rightString}`;
            }
        case 'Implies':
            {
                let leftString = ASTtoLatex(formula.left);
                if (priority(formula.left.type) >= priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `\\lparen ${leftString} \\rparen`;
                }
                let rightString = ASTtoLatex(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `\\lparen ${rightString} \\rparen`;
                }
                return `${leftString} \\rightarrow ${rightString}`;
            }
        case 'Universal':
            {
                let bodyString = ASTtoLatex(formula.body);
                if (priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1) {
                    bodyString = `\\lparen ${bodyString} \\rparen`;
                }
                return `\\forall ${formula.variable[0]}_{${formula.variable.slice(1)}} ${bodyString}`;
            }
        case 'Existential':
            {
                let bodyString = ASTtoLatex(formula.body);
                if (priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1) {
                    bodyString = `\\lparen ${bodyString} \\rparen`;
                }
                return `\\exists ${formula.variable[0]}_{${formula.variable.slice(1)}} ${bodyString}`;
            }
        case 'Or':
            {
                let leftString = ASTtoLatex(formula.left);
                if (priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `\\lparen ${leftString} \\rparen`;
                }
                let rightString = ASTtoLatex(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `\\lparen ${rightString} \\rparen`;
                }
                return `${leftString} \\lor ${rightString}`;
            }
        case 'And':
            {
                let leftString = ASTtoLatex(formula.left);
                if (priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `\\lparen ${leftString} \\rparen`;
                }
                let rightString = ASTtoLatex(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `\\lparen ${rightString} \\rparen`;
                }
                return `${leftString} \\land ${rightString}`;
            }
        case 'Not':
            {
                let bodyString = ASTtoLatex(formula.body);
                if (priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1) {
                    bodyString = `\\lparen ${bodyString} \\rparen`;
                }
                return `\\neg ${bodyString}`;
            }
        case 'Predicate':
            {
                const newString = formula.args.map((t)=>ASTtoLatexInTerm(t)).join(', ');
                return `${formula.name[0]}_{${formula.name.slice(1)}} \\lparen ${newString} \\rparen`;
            }
    }
};
const ASTtoLatexInTerm = (term)=>{
    switch(term.type){
        case 'Variable':
            {
                return `${term.name[0]}_{${term.name.slice(1)}}`;
            }
        case 'Constant':
            {
                return `${term.name[0]}_{${term.name.slice(1)}}`;
            }
        case 'Function':
            {
                const newString = term.args.map((t)=>ASTtoLatexInTerm(t)).join(', ');
                return `${term.name[0]}_{${term.name.slice(1)}} \\lparen ${newString} \\rparen`;
            }
    }
};
}),
"[project]/src/transformer/ASTtoString.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ASTtoString",
    ()=>ASTtoString,
    "ASTtoStringInTerm",
    ()=>ASTtoStringInTerm,
    "priority",
    ()=>priority
]);
const priority = (s)=>{
    switch(s){
        case 'Equivalent':
            return 7;
        case 'Implies':
            return 6;
        case 'Or':
            return 5;
        case 'And':
            return 4;
        case 'Universal':
            return 3;
        case 'Existential':
            return 3;
        case 'Not':
            return 2;
        case 'Predicate':
            return 1;
        default:
            return 0;
    }
};
const ASTtoString = (formula)=>{
    switch(formula.type){
        case 'Equivalent':
            {
                let leftString = ASTtoString(formula.left);
                if (priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `(${leftString})`;
                }
                let rightString = ASTtoString(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `(${rightString})`;
                }
                return `${leftString} :: ${rightString}`;
            }
        case 'Implies':
            {
                let leftString = ASTtoString(formula.left);
                if (priority(formula.left.type) >= priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `(${leftString})`;
                }
                let rightString = ASTtoString(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `(${rightString})`;
                }
                return `${leftString} -> ${rightString}`;
            }
        case 'Universal':
            {
                let bodyString = ASTtoString(formula.body);
                if (priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1) {
                    bodyString = `(${bodyString})`;
                }
                return `A${formula.variable}.${bodyString}`;
            }
        case 'Existential':
            {
                let bodyString = ASTtoString(formula.body);
                if (priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1) {
                    bodyString = `(${bodyString})`;
                }
                return `E${formula.variable}.${bodyString}`;
            }
        case 'Or':
            {
                let leftString = ASTtoString(formula.left);
                if (priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `(${leftString})`;
                }
                let rightString = ASTtoString(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `( ${rightString} )`;
                }
                return `${leftString} | ${rightString}`;
            }
        case 'And':
            {
                let leftString = ASTtoString(formula.left);
                if (priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1) {
                    leftString = `(${leftString})`;
                }
                let rightString = ASTtoString(formula.right);
                if (priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1) {
                    rightString = `(${rightString})`;
                }
                return `${leftString} & ${rightString}`;
            }
        case 'Not':
            {
                let bodyString = ASTtoString(formula.body);
                if (priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1) {
                    bodyString = `(${bodyString})`;
                }
                return `!${bodyString}`;
            }
        case 'Predicate':
            {
                const newString = formula.args.map((t)=>ASTtoStringInTerm(t)).join(', ');
                return `${formula.name}(${newString})`;
            }
    }
};
const ASTtoStringInTerm = (term)=>{
    switch(term.type){
        case 'Variable':
            {
                return term.name;
            }
        case 'Constant':
            {
                return term.name;
            }
        case 'Function':
            {
                const newString = term.args.map((t)=>ASTtoStringInTerm(t)).join(', ');
                return `${term.name}(${newString})`;
            }
    }
};
}),
"[project]/src/transformer/eliminateImplies.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "eliminateImplies",
    ()=>eliminateImplies
]);
const eliminateImplies = (formula)=>{
    switch(formula.type){
        case 'Equivalent':
            {
                const newLeftFormula = eliminateImplies(formula.left);
                const newRightFormula = eliminateImplies(formula.right);
                return {
                    type: 'And',
                    left: {
                        type: 'Or',
                        left: {
                            type: 'Not',
                            body: newLeftFormula
                        },
                        right: newRightFormula
                    },
                    right: {
                        type: 'Or',
                        left: {
                            type: 'Not',
                            body: newRightFormula
                        },
                        right: newLeftFormula
                    }
                };
            }
        case 'Implies':
            {
                const newLeftFormula = eliminateImplies(formula.left);
                const newRightFormula = eliminateImplies(formula.right);
                return {
                    type: 'Or',
                    left: {
                        type: 'Not',
                        body: newLeftFormula
                    },
                    right: newRightFormula
                };
            }
        case 'Universal':
        case 'Existential':
            {
                const newBodyFormula = eliminateImplies(formula.body);
                return {
                    type: formula.type,
                    variable: formula.variable,
                    body: newBodyFormula
                };
            }
        case 'Or':
        case 'And':
            {
                const newLeftFormula = eliminateImplies(formula.left);
                const newRightFormula = eliminateImplies(formula.right);
                return {
                    type: formula.type,
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                const newBodyFormula = eliminateImplies(formula.body);
                return {
                    type: 'Not',
                    body: newBodyFormula
                };
            }
        case 'Predicate':
            {
                return formula;
            }
    }
};
}),
"[project]/src/transformer/errors.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FormulaTransformError",
    ()=>FormulaTransformError,
    "createAmbiguousParseError",
    ()=>createAmbiguousParseError,
    "createConstantLimitError",
    ()=>createConstantLimitError,
    "createFunctionLimitError",
    ()=>createFunctionLimitError,
    "createParseError",
    ()=>createParseError,
    "createVariableLimitError",
    ()=>createVariableLimitError
]);
class FormulaTransformError extends Error {
    code;
    stage;
    details;
    constructor(code, stage, message, details){
        super(message);
        this.name = 'FormulaTransformError';
        this.code = code;
        this.stage = stage;
        this.details = details;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
const createParseError = (message, details)=>{
    return new FormulaTransformError('PARSE_ERROR', 'parse', message, details);
};
const createAmbiguousParseError = (resultCount)=>{
    return new FormulaTransformError('AMBIGUOUS_PARSE', 'parse', `構文解析結果が ${resultCount} 件あり、一意に決められませんでした。`, {
        resultCount
    });
};
const createVariableLimitError = (stage, nextIndex)=>{
    return new FormulaTransformError('VARIABLE_LIMIT_EXCEEDED', stage, `変数 x1 から x99 までしか使えません。${nextIndex} 番目の変数が必要になりました。`, {
        nextIndex,
        limit: 99
    });
};
const createConstantLimitError = (stage)=>{
    return new FormulaTransformError('CONSTANT_LIMIT_EXCEEDED', stage, '定数 a1 から a99 までしか使えません。スコーレム化に必要な定数が不足しました。', {
        limit: 99
    });
};
const createFunctionLimitError = (stage)=>{
    return new FormulaTransformError('FUNCTION_LIMIT_EXCEEDED', stage, 'スコーレム関数 f1 から f99 までしか使えません。スコーレム化に必要な関数が不足しました。', {
        limit: 99
    });
};
}),
"[project]/src/transformer/renameVariables.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "renameVariables",
    ()=>renameVariables,
    "renameVariablesInTerm",
    ()=>renameVariablesInTerm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/errors.ts [app-route] (ecmascript)");
;
const renameVariables = (formula, variableMap = new Map(), state = {
    idx: 1
})=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
        case 'Existential':
            {
                if (state.idx > 99) {
                    throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createVariableLimitError"])('renameVariables', state.idx);
                }
                const newVariable = 'x' + state.idx.toString();
                state.idx++;
                const copyedMap = new Map(variableMap);
                copyedMap.set(formula.variable, newVariable);
                const newBodyFormula = renameVariables(formula.body, copyedMap, state);
                return {
                    type: formula.type,
                    variable: newVariable,
                    body: newBodyFormula
                };
            }
        case 'Or':
        case 'And':
            {
                const newLeftFormula = renameVariables(formula.left, variableMap, state);
                const newRightFormula = renameVariables(formula.right, variableMap, state);
                return {
                    type: formula.type,
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                const newBodyFormula = renameVariables(formula.body, variableMap, state);
                return {
                    type: 'Not',
                    body: newBodyFormula
                };
            }
        case 'Predicate':
            {
                return {
                    type: 'Predicate',
                    name: formula.name,
                    args: formula.args.map((t)=>renameVariablesInTerm(t, variableMap))
                };
            }
    }
};
const renameVariablesInTerm = (term, variableMap)=>{
    switch(term.type){
        case 'Variable':
            {
                if (!variableMap.has(term.name)) return term;
                const newName = variableMap.get(term.name) || term.name;
                return {
                    type: 'Variable',
                    name: newName
                };
            }
        case 'Constant':
            {
                return term;
            }
        case 'Function':
            {
                return {
                    type: 'Function',
                    name: term.name,
                    args: term.args.map((t)=>renameVariablesInTerm(t, variableMap))
                };
            }
    }
};
}),
"[project]/src/transformer/replaceVariables.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "replaceVariables",
    ()=>replaceVariables,
    "replaceVariablesInFormula",
    ()=>replaceVariablesInFormula,
    "replaceVariablesInTerm",
    ()=>replaceVariablesInTerm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/errors.ts [app-route] (ecmascript)");
;
const replaceVariables = (formula)=>{
    const newMap = new Map();
    let st = {
        idx: 1
    };
    formula = replaceVariablesInFormula(formula, newMap, st);
    for(let i = st.idx - 1; i > 0; i--){
        formula = {
            type: 'Universal',
            variable: `x${i}`,
            body: formula
        };
    }
    return formula;
};
const replaceVariablesInFormula = (formula, variableMap, state)=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
            {
                return replaceVariablesInFormula(formula.body, variableMap, state);
            }
        case 'Existential':
            {
                return formula;
            }
        case 'Or':
            {
                const newLeftFormula = replaceVariablesInFormula(formula.left, variableMap, state);
                const newRightFormula = replaceVariablesInFormula(formula.right, variableMap, state);
                return {
                    type: formula.type,
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'And':
            {
                const newLeftMap = new Map();
                const newLeftFormula = replaceVariablesInFormula(formula.left, newLeftMap, state);
                const newRightMap = new Map();
                const newRightFormula = replaceVariablesInFormula(formula.right, newRightMap, state);
                return {
                    type: formula.type,
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                const newBodyFormula = replaceVariablesInFormula(formula.body, variableMap, state);
                return {
                    type: 'Not',
                    body: newBodyFormula
                };
            }
        case 'Predicate':
            {
                return {
                    type: 'Predicate',
                    name: formula.name,
                    args: formula.args.map((t)=>replaceVariablesInTerm(t, variableMap, state))
                };
            }
    }
};
const replaceVariablesInTerm = (term, variableMap, state)=>{
    switch(term.type){
        case 'Variable':
            {
                if (!variableMap.has(term.name)) {
                    if (state.idx > 99) {
                        throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createVariableLimitError"])('replaceVariables', state.idx);
                    }
                    const newVariable = 'x' + state.idx.toString();
                    state.idx++;
                    variableMap.set(term.name, newVariable);
                    const newName = newVariable || term.name;
                    return {
                        type: 'Variable',
                        name: newName
                    };
                } else {
                    const newName = variableMap.get(term.name) || term.name;
                    return {
                        type: 'Variable',
                        name: newName
                    };
                }
            }
        case 'Constant':
            {
                return term;
            }
        case 'Function':
            {
                return {
                    type: 'Function',
                    name: term.name,
                    args: term.args.map((t)=>replaceVariablesInTerm(t, variableMap, state))
                };
            }
    }
};
}),
"[project]/src/transformer/skolemize.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "checkUsableConstantAndFunctionInFormula",
    ()=>checkUsableConstantAndFunctionInFormula,
    "checkUsableConstantAndFunctionInTerm",
    ()=>checkUsableConstantAndFunctionInTerm,
    "removeExistentialInFormula",
    ()=>removeExistentialInFormula,
    "removeExistentialInTerm",
    ()=>removeExistentialInTerm,
    "skolemize",
    ()=>skolemize
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/transformer/errors.ts [app-route] (ecmascript)");
;
const skolemize = (formula)=>{
    const unUsedConstantSet = new Set();
    const unUsedFunctionSet = new Set();
    for(let i = 1; i < 100; i++){
        unUsedConstantSet.add(`a${i}`);
        unUsedFunctionSet.add(`f${i}`);
    }
    checkUsableConstantAndFunctionInFormula(formula, unUsedConstantSet, unUsedFunctionSet);
    return removeExistentialInFormula(formula, unUsedConstantSet, unUsedFunctionSet);
};
const checkUsableConstantAndFunctionInFormula = (formula, unUsedConstantSet, unUsedFunctionSet)=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
        case 'Existential':
            {
                checkUsableConstantAndFunctionInFormula(formula.body, unUsedConstantSet, unUsedFunctionSet);
                return;
            }
        case 'Or':
        case 'And':
            {
                checkUsableConstantAndFunctionInFormula(formula.left, unUsedConstantSet, unUsedFunctionSet);
                checkUsableConstantAndFunctionInFormula(formula.right, unUsedConstantSet, unUsedFunctionSet);
                return;
            }
        case 'Not':
            {
                checkUsableConstantAndFunctionInFormula(formula.body, unUsedConstantSet, unUsedFunctionSet);
                return;
            }
        case 'Predicate':
            {
                formula.args.forEach((t)=>checkUsableConstantAndFunctionInTerm(t, unUsedConstantSet, unUsedFunctionSet));
                return;
            }
    }
};
const checkUsableConstantAndFunctionInTerm = (term, unUsedConstantSet, unUsedFunctionSet)=>{
    switch(term.type){
        case 'Variable':
            {
                return;
            }
        case 'Constant':
            {
                unUsedConstantSet.delete(term.name);
                return;
            }
        case 'Function':
            {
                unUsedFunctionSet.delete(term.name);
                term.args.forEach((t)=>checkUsableConstantAndFunctionInTerm(t, unUsedConstantSet, unUsedFunctionSet));
                return;
            }
    }
};
const removeExistentialInFormula = (formula, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray = new Array(), existentialVariablesMap = new Map(), replacedVariablesMap = new Map())=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
            {
                const newBodyFormula = removeExistentialInFormula(formula.body, unUsedConstantSet, unUsedFunctionSet, [
                    ...universalVariablesArray,
                    formula.variable
                ], existentialVariablesMap, replacedVariablesMap);
                return {
                    type: formula.type,
                    variable: formula.variable,
                    body: newBodyFormula
                };
            }
        case 'Existential':
            {
                const copyMap = new Map(existentialVariablesMap);
                copyMap.set(formula.variable, [
                    ...universalVariablesArray
                ]);
                const newBodyFormula = removeExistentialInFormula(formula.body, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, copyMap, replacedVariablesMap);
                return newBodyFormula;
            }
        case 'Or':
        case 'And':
            {
                const newLeftFormula = removeExistentialInFormula(formula.left, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, existentialVariablesMap, replacedVariablesMap);
                const newRightFormula = removeExistentialInFormula(formula.right, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, existentialVariablesMap, replacedVariablesMap);
                return {
                    type: formula.type,
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                const newBodyFormula = removeExistentialInFormula(formula.body, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, existentialVariablesMap, replacedVariablesMap);
                return {
                    type: 'Not',
                    body: newBodyFormula
                };
            }
        case 'Predicate':
            {
                return {
                    type: 'Predicate',
                    name: formula.name,
                    args: formula.args.map((t)=>removeExistentialInTerm(t, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, existentialVariablesMap, replacedVariablesMap))
                };
            }
    }
};
const removeExistentialInTerm = (term, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, existentialVariablesMap, replacedVariablesMap)=>{
    switch(term.type){
        case 'Variable':
            {
                if (!existentialVariablesMap.has(term.name)) return term;
                const universalVariables = existentialVariablesMap.get(term.name);
                if (universalVariables?.length === 0) {
                    if (replacedVariablesMap.has(term.name)) {
                        return {
                            type: 'Constant',
                            name: replacedVariablesMap.get(term.name) || 'a1'
                        };
                    }
                    const newConstant = takeNextName(unUsedConstantSet, 'removeExistentialInTerm', 'constant');
                    replacedVariablesMap.set(term.name, newConstant);
                    return {
                        type: 'Constant',
                        name: newConstant
                    };
                } else {
                    if (replacedVariablesMap.has(term.name)) {
                        return {
                            type: 'Function',
                            name: replacedVariablesMap.get(term.name) || 'f1',
                            args: universalVariables?.map((x)=>{
                                return {
                                    type: 'Variable',
                                    name: x
                                };
                            }) || []
                        };
                    }
                    const newFunction = takeNextName(unUsedFunctionSet, 'removeExistentialInTerm', 'function');
                    replacedVariablesMap.set(term.name, newFunction);
                    return {
                        type: 'Function',
                        name: newFunction,
                        args: universalVariables?.map((x)=>{
                            return {
                                type: 'Variable',
                                name: x
                            };
                        }) || []
                    };
                }
            }
        case 'Constant':
            {
                return term;
            }
        case 'Function':
            {
                return {
                    type: 'Function',
                    name: term.name,
                    args: term.args.map((t)=>removeExistentialInTerm(t, unUsedConstantSet, unUsedFunctionSet, universalVariablesArray, existentialVariablesMap, replacedVariablesMap))
                };
            }
    }
};
const takeNextName = (availableNames, stage, kind)=>{
    const iterator = availableNames.values().next();
    if (iterator.done || !iterator.value) {
        if (kind === 'constant') {
            throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createConstantLimitError"])(stage);
        }
        throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$transformer$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createFunctionLimitError"])(stage);
    }
    availableNames.delete(iterator.value);
    return iterator.value;
};
}),
"[project]/src/transformer/toCNF.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "toCNF",
    ()=>toCNF
]);
const toCNF = (formula)=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
            {
                const newBodyFormula = toCNF(formula.body);
                return {
                    type: 'Universal',
                    variable: formula.variable,
                    body: newBodyFormula
                };
            }
        case 'Existential':
            {
                return formula;
            }
        case 'Or':
            {
                const newLeftFormula = toCNF(formula.left);
                const newRightFormula = toCNF(formula.right);
                if (newLeftFormula.type == 'And') {
                    return {
                        type: 'And',
                        left: toCNF({
                            type: 'Or',
                            left: newLeftFormula.left,
                            right: newRightFormula
                        }),
                        right: toCNF({
                            type: 'Or',
                            left: newLeftFormula.right,
                            right: newRightFormula
                        })
                    };
                } else if (newRightFormula.type == 'And') {
                    return {
                        type: 'And',
                        left: toCNF({
                            type: 'Or',
                            left: newLeftFormula,
                            right: newRightFormula.left
                        }),
                        right: toCNF({
                            type: 'Or',
                            left: newLeftFormula,
                            right: newRightFormula.right
                        })
                    };
                } else {
                    return {
                        type: 'Or',
                        left: newLeftFormula,
                        right: newRightFormula
                    };
                }
            }
        case 'And':
            {
                const newLeftFormula = toCNF(formula.left);
                const newRightFormula = toCNF(formula.right);
                return {
                    type: 'And',
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                return formula;
            }
        case 'Predicate':
            {
                return formula;
            }
    }
};
}),
"[project]/src/transformer/toNNF.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "toNNF",
    ()=>toNNF
]);
const toNNF = (formula, toNot = false)=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
            {
                const newBodyFormula = toNNF(formula.body, toNot);
                return {
                    type: toNot ? 'Existential' : 'Universal',
                    variable: formula.variable,
                    body: newBodyFormula
                };
            }
        case 'Existential':
            {
                const newBodyFormula = toNNF(formula.body, toNot);
                return {
                    type: toNot ? 'Universal' : 'Existential',
                    variable: formula.variable,
                    body: newBodyFormula
                };
            }
        case 'Or':
            {
                const newLeftFormula = toNNF(formula.left, toNot);
                const newRightFormula = toNNF(formula.right, toNot);
                return {
                    type: toNot ? 'And' : 'Or',
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'And':
            {
                const newLeftFormula = toNNF(formula.left, toNot);
                const newRightFormula = toNNF(formula.right, toNot);
                return {
                    type: toNot ? 'Or' : 'And',
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                const newBodyFormula = toNNF(formula.body, !toNot);
                return newBodyFormula;
            }
        case 'Predicate':
            {
                if (toNot) {
                    return {
                        type: 'Not',
                        body: formula
                    };
                } else {
                    return formula;
                }
            }
    }
};
}),
"[project]/src/transformer/toPNF.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "moveUniversalToFront",
    ()=>moveUniversalToFront,
    "toPNF",
    ()=>toPNF
]);
const toPNF = (formula)=>{
    const universalArray = new Array();
    formula = moveUniversalToFront(formula, universalArray);
    for(let i = universalArray.length - 1; i >= 0; i--){
        formula = {
            type: 'Universal',
            variable: universalArray[i],
            body: formula
        };
    }
    return formula;
};
const moveUniversalToFront = (formula, universalArray)=>{
    switch(formula.type){
        case 'Equivalent':
        case 'Implies':
            {
                return formula;
            }
        case 'Universal':
            {
                universalArray.push(formula.variable);
                const newBodyFormula = moveUniversalToFront(formula.body, universalArray);
                return newBodyFormula;
            }
        case 'Existential':
            {
                return formula;
            }
        case 'Or':
        case 'And':
            {
                const newLeftFormula = moveUniversalToFront(formula.left, universalArray);
                const newRightFormula = moveUniversalToFront(formula.right, universalArray);
                return {
                    type: formula.type,
                    left: newLeftFormula,
                    right: newRightFormula
                };
            }
        case 'Not':
            {
                const newBodyFormula = moveUniversalToFront(formula.body, universalArray);
                return {
                    type: 'Not',
                    body: newBodyFormula
                };
            }
        case 'Predicate':
            {
                return formula;
            }
    }
};
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1tys5bs._.js.map