import type { Formula } from "./ast.ts";

export const eliminateImplies = (formula: Formula) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : {
      const newLeftFormula : Formula = eliminateImplies(formula.left);
      const newRightFormula : Formula = eliminateImplies(formula.right);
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
      }
    }

    case 'Implies' : {
      const newLeftFormula : Formula = eliminateImplies(formula.left);
      const newRightFormula : Formula = eliminateImplies(formula.right);
      return {
        type: 'Or',
        left: {
          type: 'Not',
          body: newLeftFormula
        },
        right: newRightFormula
      }
    }

    case 'Universal' : 
    case 'Existential' : {
      const newBodyFormula : Formula = eliminateImplies(formula.body);
      return {
        type: formula.type,
        variable: formula.variable,
        body: newBodyFormula
      }
    }

    case 'Or' : 
    case 'And' : {
      const newLeftFormula : Formula = eliminateImplies(formula.left);
      const newRightFormula : Formula = eliminateImplies(formula.right);
      return {
        type: formula.type,
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      const newBodyFormula : Formula = eliminateImplies(formula.body);
      return {
        type: 'Not',
        body: newBodyFormula
      }
    }

    case 'Predicate' : {
      return formula
    }
  }
}
