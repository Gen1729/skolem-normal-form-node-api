import type { Term, Formula } from "./ast.ts";
import { createConstantLimitError, createFunctionLimitError } from "./errors.js";

export const skolemize = (formula: Formula) : Formula => {
  const unUsedConstantSet = new Set<string>();
  const unUsedFunctionSet = new Set<string>();
  for(let i : number = 1; i < 100; i++){
    unUsedConstantSet.add(`a${i}`);
    unUsedFunctionSet.add(`f${i}`);
  }
  checkUsableConstantAndFunctionInFormula(formula,unUsedConstantSet,unUsedFunctionSet);

  return removeExistentialInFormula(formula,unUsedConstantSet,unUsedFunctionSet);
}

export const checkUsableConstantAndFunctionInFormula = (formula: Formula, unUsedConstantSet : Set<string>, unUsedFunctionSet : Set<string>) => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : 
    case 'Existential' : {
      checkUsableConstantAndFunctionInFormula(formula.body,unUsedConstantSet,unUsedFunctionSet);
      return;
    }

    case 'Or' : 
    case 'And' : {
      checkUsableConstantAndFunctionInFormula(formula.left,unUsedConstantSet,unUsedFunctionSet);
      checkUsableConstantAndFunctionInFormula(formula.right,unUsedConstantSet,unUsedFunctionSet);
      return;
    }

    case 'Not' : {
      checkUsableConstantAndFunctionInFormula(formula.body,unUsedConstantSet,unUsedFunctionSet);
      return;
    }

    case 'Predicate' : {
      formula.args.forEach(t => checkUsableConstantAndFunctionInTerm(t,unUsedConstantSet,unUsedFunctionSet));
      return;
    }
  }
}

export const checkUsableConstantAndFunctionInTerm = (term: Term, unUsedConstantSet : Set<string>, unUsedFunctionSet : Set<string>) => {
  switch (term.type) {
    case 'Variable' : {
      return;
    }

    case 'Constant' : {
      unUsedConstantSet.delete(term.name);
      return;
    }

    case 'Function' : {
      unUsedFunctionSet.delete(term.name);
      term.args.forEach(t => checkUsableConstantAndFunctionInTerm(t,unUsedConstantSet,unUsedFunctionSet));
      return;
    }
  }
}

export const removeExistentialInFormula = (formula : Formula, unUsedConstantSet : Set<string>, unUsedFunctionSet : Set<string>,universalVariablesArray : Array<string> = new Array(), existentialVariablesMap : Map<string,Array<string>> = new Map(), replacedVariablesMap : Map<string,string> = new Map()) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : {
      const newBodyFormula : Formula = removeExistentialInFormula(formula.body,unUsedConstantSet,unUsedFunctionSet,[...universalVariablesArray, formula.variable],existentialVariablesMap,replacedVariablesMap);
      return {
        type: formula.type,
        variable: formula.variable,
        body: newBodyFormula
      }
    }

    case 'Existential' : {
      const copyMap = new Map(existentialVariablesMap);
      copyMap.set(formula.variable, [...universalVariablesArray]);
      const newBodyFormula : Formula = removeExistentialInFormula(formula.body,unUsedConstantSet,unUsedFunctionSet,universalVariablesArray,copyMap,replacedVariablesMap);
      return newBodyFormula
    }

    case 'Or' : 
    case 'And' : {
      const newLeftFormula : Formula = removeExistentialInFormula(formula.left,unUsedConstantSet,unUsedFunctionSet,universalVariablesArray,existentialVariablesMap,replacedVariablesMap);
      const newRightFormula : Formula = removeExistentialInFormula(formula.right,unUsedConstantSet,unUsedFunctionSet,universalVariablesArray,existentialVariablesMap,replacedVariablesMap);
      return {
        type: formula.type,
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      const newBodyFormula : Formula = removeExistentialInFormula(formula.body,unUsedConstantSet,unUsedFunctionSet,universalVariablesArray,existentialVariablesMap,replacedVariablesMap);
      return {
        type: 'Not',
        body: newBodyFormula
      }
    }

    case 'Predicate' : {
      return {
        type: 'Predicate',
        name: formula.name,
        args: formula.args.map(t => removeExistentialInTerm(t,unUsedConstantSet,unUsedFunctionSet,universalVariablesArray,existentialVariablesMap,replacedVariablesMap))
      }
    }
  }
}

export const removeExistentialInTerm = (term: Term, unUsedConstantSet : Set<string>, unUsedFunctionSet : Set<string>,universalVariablesArray : Array<string>, existentialVariablesMap : Map<string,Array<string>>, replacedVariablesMap : Map<string,string>) : Term => {
  switch (term.type) {
    case 'Variable' : {
      if (!existentialVariablesMap.has(term.name)) return term;
      const universalVariables = existentialVariablesMap.get(term.name);

      if (universalVariables?.length === 0) {
        if(replacedVariablesMap.has(term.name)){
          return {
            type: 'Constant',
            name: replacedVariablesMap.get(term.name) || 'a1'
          }
        }
        const newConstant = takeNextName(unUsedConstantSet, 'removeExistentialInTerm', 'constant');
        replacedVariablesMap.set(term.name,newConstant);
        return {
          type: 'Constant',
          name: newConstant
        }
      }else{
        if(replacedVariablesMap.has(term.name)){
          return {
            type: 'Function',
            name: replacedVariablesMap.get(term.name) || 'f1',
            args: universalVariables?.map(x => {return {type: 'Variable', name: x}}) || []
          }
        }
        const newFunction = takeNextName(unUsedFunctionSet, 'removeExistentialInTerm', 'function');
        replacedVariablesMap.set(term.name,newFunction);
        return {
          type: 'Function',
          name: newFunction,
          args: universalVariables?.map(x => {return {type: 'Variable', name: x}}) || []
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
        args: term.args.map(t => removeExistentialInTerm(t,unUsedConstantSet,unUsedFunctionSet,universalVariablesArray,existentialVariablesMap,replacedVariablesMap))
      }
    }
  }
}

const takeNextName = (availableNames: Set<string>, stage: string, kind: 'constant' | 'function') : string => {
  const iterator = availableNames.values().next();
  if (iterator.done || !iterator.value) {
    if (kind === 'constant') {
      throw createConstantLimitError(stage);
    }

    throw createFunctionLimitError(stage);
  }

  availableNames.delete(iterator.value);
  return iterator.value;
}