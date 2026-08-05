import type { Term, Formula } from "./ast.ts";
import { createVariableLimitError } from "./errors.js";

export const replaceVariables = (formula : Formula) : Formula => {
  const newMap : Map<string, string> = new Map();
  let st : { idx: number } = { idx: 1 };
  formula = replaceVariablesInFormula(formula,newMap,st);

  for(let i = st.idx - 1; i > 0; i--){
    formula = {
      type: 'Universal',
      variable: `x${i}`,
      body: formula
    }
  }

  return formula;
}

export const replaceVariablesInFormula = (formula: Formula, variableMap : Map<string, string>, state: { idx: number }) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : {
      return replaceVariablesInFormula(formula.body,variableMap,state);
    }

    case 'Existential' : {
      return formula;
    }

    case 'Or' : {
      const newLeftFormula : Formula = replaceVariablesInFormula(formula.left,variableMap,state);
      const newRightFormula : Formula = replaceVariablesInFormula(formula.right,variableMap,state);
      return {
        type: formula.type,
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'And' : {
      const newLeftMap : Map<string, string> = new Map();
      const newLeftFormula : Formula = replaceVariablesInFormula(formula.left,newLeftMap,state);
      const newRightMap : Map<string, string> = new Map();
      const newRightFormula : Formula = replaceVariablesInFormula(formula.right,newRightMap,state);
      return {
        type: formula.type,
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      const newBodyFormula : Formula = replaceVariablesInFormula(formula.body,variableMap,state);
      return {
        type: 'Not',
        body: newBodyFormula
      }
    }

    case 'Predicate' : {
      return {
        type: 'Predicate',
        name: formula.name,
        args: formula.args.map(t => replaceVariablesInTerm(t,variableMap,state))
      }
    }
  }
}

export const replaceVariablesInTerm = (term: Term, variableMap : Map<string, string>, state: { idx: number }) : Term => {
  switch (term.type) {
    case 'Variable' : {
      if(!variableMap.has(term.name)){
        if (state.idx > 99) {
          throw createVariableLimitError('replaceVariables', state.idx);
        }
        const newVariable : string = 'x' + state.idx.toString();
        state.idx++;
        variableMap.set(term.name,newVariable);
        const newName : string = newVariable || term.name;
        return {
          type: 'Variable',
          name: newName
        }
      }else{
        const newName : string = variableMap.get(term.name) || term.name;
        return {
          type: 'Variable',
          name: newName
        }
      }
    }

    case 'Constant' : {
      return term
    }

    case 'Function' : {
      return {
        type: 'Function',
        name: term.name,
        args: term.args.map(t => replaceVariablesInTerm(t,variableMap,state))
      }
    }
  }
}
