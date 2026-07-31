import type { Formula } from "./ast.ts";

export const toNNF = (formula: Formula, toNot: boolean = false) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : {
      const newBodyFormula : Formula = toNNF(formula.body,toNot);
      return {
        type: toNot ? 'Existential' : 'Universal',
        variable: formula.variable,
        body: newBodyFormula
      }
    }

    case 'Existential' : {
      const newBodyFormula : Formula = toNNF(formula.body,toNot);
      return {
        type: toNot ? 'Universal' : 'Existential',
        variable: formula.variable,
        body: newBodyFormula
      }
    }

    case 'Or' : {
      const newLeftFormula : Formula = toNNF(formula.left,toNot);
      const newRightFormula : Formula = toNNF(formula.right,toNot);
      return {
        type: toNot ? 'And' : 'Or',
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'And' : {
      const newLeftFormula : Formula = toNNF(formula.left,toNot);
      const newRightFormula : Formula = toNNF(formula.right,toNot);
      return {
        type: toNot ? 'Or' : 'And',
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      const newBodyFormula : Formula = toNNF(formula.body,!toNot);
      return newBodyFormula
    }

    case 'Predicate' : {
      if(toNot){
        return {
          type: 'Not',
          body: formula
        }
      }else{
        return formula
      }
    }
  }
}
