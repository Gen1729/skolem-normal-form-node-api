import type { Formula } from "./ast.ts";

export const toCNF = (formula: Formula) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : {
      const newBodyFormula : Formula = toCNF(formula.body);
      return {
        type: 'Universal',
        variable: formula.variable,
        body: newBodyFormula
      }
    }

    case 'Existential' : {
      return formula;
    }

    case 'Or' : {
      const newLeftFormula : Formula = toCNF(formula.left);
      const newRightFormula : Formula = toCNF(formula.right);
      if(newLeftFormula.type == 'And'){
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
        }
      }else if(newRightFormula.type == 'And'){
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
        }
      }else{
        return {
          type: 'Or',
          left: newLeftFormula,
          right: newRightFormula
        }
      }
    }

    case 'And' : {
      const newLeftFormula : Formula = toCNF(formula.left);
      const newRightFormula : Formula = toCNF(formula.right);
      return {
        type: 'And',
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      return formula;
    }

    case 'Predicate' : {
      return formula;
    }
  }
}
