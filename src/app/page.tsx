'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
// @ts-ignore
const { InlineMath, BlockMath } = require('react-katex');

const stepLabels: Record<string, string> = {
  input: '入力された述語論理式',
  eliminateImplies: '同値と含意の除去',
  toNNF: '二重否定の除去とド・モルガンの法則による否定記号の原子論理式の前へ移動',
  renameVariables: '変数の標準化',
  skolemize: 'スコーレム関数を用いた存在記号の除去',
  toPNF: '冠頭形への変形',
  toCNF: '連言標準形へ変換',
  replaceVariables: '変数の独立化',
};

type ApiSuccessResponse = {
  ok: true;
  input: string;
  result: {
    skolemNormalForm: string;
    skolemNormalFormInLatex: string;
    steps: {
      stage: string;
      formula: string;
      latex: string;
    }[];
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

type ApiResponse = ApiSuccessResponse | ApiErrorResponse;

const sample = 'Ex1.Ax2.F1(x1,x2) | F2(x1) -> Ex1.Ax3.F3(x1,x3)';

const samples = [
  {
    label: '例1',
    formula: 'Ex1.Ax2.F1(x1,x2) | F2(x1) -> Ex1.Ax3.F3(x1,x3)',
  },
  {
    label: '例2',
    formula: 'Ax1.Ex2.(F1(x1) -> F2(x2))',
  },
  {
    label: '例3',
    formula: 'Ax1.(Ex1. F1(x1) & Ax1.F2(x1))',
  },
  {
    label: '例4',
    formula: '!(Ax1.Ex2.F1(x1, x2) :: Ax3.F2(x3))',
  },
  {
    label: '例5',
    formula: '(Ax1.F1(x1)) -> (Ex2.F2(x2))',
  },
  {
    label: '例6',
    formula: 'Ax1.Ex2.Ax3.Ex4.(F1(x1, x2) | F2(x3, x4))',
  },
  {
    label: '例7',
    formula: '(Ax1.F1(x1)) & (Ex1.F2(x1))',
  },
  {
    label: '例8',
    formula: 'Ax1.(Ex1.F1(x1, x2) -> !(Ax2.(F2(x1, x2) :: Ex1.F3(x1))))',
  },
];

export default function HomePage() {
  const [formula, setFormula] = useState(sample);
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch('/api/skolemize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ formula }),
      });

      const data = (await res.json()) as ApiResponse;
      setResponse(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setResponse({
        ok: false,
        input: formula,
        error: {
          code: 'NETWORK_ERROR',
          stage: 'client',
          message,
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="shell">
      <section className="hero">
        <h1>スコーレム標準形変換</h1>
        <p className="lead">
          述語論理式をスコーレム標準形に変換します。
          変換後は最終結果と途中式を表示します。
        </p>
      </section>

      <section className="card">
        <h2 className="sectionTitle">使い方</h2>
        <ol className="guideList">
          <li>述語論理式を入力します。</li>
          <li>「スコーレム化する」を押します。</li>
          <li>最終結果と途中変換を確認します。</li>
        </ol>
        <div className="sampleArea">
          <p className="sampleTitle">入力例</p>
          <div className="sampleButtons">
            {samples.map((item) => (
              <button key={item.label} type="button" className="sampleButton" onClick={() => setFormula(item.formula)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card infoGrid">
        <div>
          <h2 className="sectionTitle">使える記号</h2>
          <ul className="plainList">
            <li>変数: x1 から x99</li>
            <li>定数: a1 から a99</li>
            <li>スコーレム関数: f1 から f99</li>
            <li>述語記号: F1 から F99</li>
            <li>論理記号: 
              <ul>
                <li><b>A</b> : 全称記号</li>
                <li><b>E</b> : 存在記号</li>    
                <li><b>!</b> : 否定</li> 
                <li><b>&</b> : 論理積</li>
                <li><b>|</b> : 論理和</li>
                <li><b>-&gt;</b> : 含意</li>
                <li><b>::</b> : 同値</li>
                <li><b>.</b> : 量化子の区切り ex) Ax1.</li>
                <li><b>,</b> : 引数の区切り ex) F1(x1, x2) </li>
                <li><b>( )</b> : 括弧</li>
                
              </ul>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="sectionTitle">優先順位</h2>
          <ol className="plainList ordered">
            <li>述語記号</li>
            <li>否定 !</li>
            <li>量化子 A, E</li>
            <li>論理積 &</li>
            <li>論理和 |</li>
            <li>含意 -&gt;</li>
            <li>同値 ::</li>
          </ol>
        </div>
      </section>

      <section className="card">
        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="formula">述語論理式</label>
          <textarea
            id="formula"
            value={formula}
            onChange={(event) => setFormula(event.target.value)}
            rows={6}
            spellCheck={false}
            placeholder="例: Ex1.Ax2.F1(x1,x2) -> ..."
          />
          <div className="actions">
            <button type="submit" disabled={loading}>
              {loading ? '変換中' : 'スコーレム化する'}
            </button>
            <button type="button" className="ghost" onClick={() => setFormula('')}>
              クリア
            </button>
          </div>
        </form>
      </section>

      <section className="card resultCard">
        <div className="resultHeader">
          <h2>結果</h2>
          <span>{response ? (response.ok ? '成功' : 'エラー') : '未実行'}</span>
        </div>

        {!response ? (
          <p className="placeholder">ここにスコーレム標準形またはエラーが表示されます。</p>
        ) : response.ok ? (
          <div className="resultBlock">
            <div className="finalResult">
              <p className="sectionLabel">最終結果</p>
              <pre>{response.result.skolemNormalForm}</pre>
              <div className="formulaDivider" aria-hidden="true" />
              <div className="latexView">
                <BlockMath math={response.result.skolemNormalFormInLatex} />
              </div>
            </div>
            <div className="steps">
              <p className="sectionLabel">途中式</p>
              <ol>
                {response.result.steps.map((step) => (
                  <li key={step.stage}>
                    <div className="stepStage">{stepLabels[step.stage] ?? step.stage}</div>
                    <pre>{step.formula}</pre>
                    <div className="formulaDivider" aria-hidden="true" />
                    <div className="latexView">
                      <BlockMath math={step.latex} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : (
          <div className="errorBox">
            <p className="errorTitle">{response.error.code}</p>
            <p>{response.error.message}</p>
            <p className="meta">段階: {response.error.stage}</p>
          </div>
        )}
      </section>
    </main>
  );
}