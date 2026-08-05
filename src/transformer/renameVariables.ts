import type { Term, Formula } from "./ast.ts";
import { createVariableLimitError } from "./errors.js";

export const renameVariables = (formula: Formula, variableMap : Map<string, string> = new Map(), state: { idx: number } = { idx: 1 }) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : 
    case 'Existential' : {
      if (state.idx > 99) {
        throw createVariableLimitError('renameVariables', state.idx);
      }
      const newVariable : string = 'x' + state.idx.toString();
      state.idx++;
      const copyedMap = new Map(variableMap);
      copyedMap.set(formula.variable,newVariable);
      const newBodyFormula : Formula = renameVariables(formula.body,copyedMap,state);
      return {
        type: formula.type,
        variable: newVariable,
        body: newBodyFormula
      }
    }

    case 'Or' : 
    case 'And' : {
      const newLeftFormula : Formula = renameVariables(formula.left,variableMap,state);
      const newRightFormula : Formula = renameVariables(formula.right,variableMap,state);
      return {
        type: formula.type,
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      const newBodyFormula : Formula = renameVariables(formula.body,variableMap,state);
      return {
        type: 'Not',
        body: newBodyFormula
      }
    }

    case 'Predicate' : {
      return {
        type: 'Predicate',
        name: formula.name,
        args: formula.args.map(t => renameVariablesInTerm(t,variableMap))
      }
    }
  }
}

export const renameVariablesInTerm = (term: Term, variableMap : Map<string, string>) : Term => {
  switch (term.type) {
    case 'Variable' : {
      if(!variableMap.has(term.name))return term;
      const newName : string = variableMap.get(term.name) || term.name;
      return {
        type: 'Variable',
        name: newName
      }
    }

    case 'Constant' : {
      return term
    }

    case 'Function' : {
      return {
        type: 'Function',
        name: term.name,
        args: term.args.map(t => renameVariablesInTerm(t,variableMap))
      }
    }
  }
}
