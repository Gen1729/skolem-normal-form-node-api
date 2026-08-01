import type { Formula } from "./ast.ts";

export const toPNF = (formula: Formula) : Formula => {
  const universalArray = new Array<string>();
  formula = moveUniversalToFront(formula, universalArray);

  for (let i = universalArray.length - 1; i >= 0; i--){
    formula = {
      type:'Universal',
      variable: universalArray[i],
      body: formula
    }
  }

  return formula;
}

export const moveUniversalToFront = (formula: Formula, universalArray: Array<string>) : Formula => {
  switch (formula.type) {
    case 'Equivalent' : 
    case 'Implies' : {
      return formula;
    }

    case 'Universal' : {
      universalArray.push(formula.variable);
      const newBodyFormula : Formula = moveUniversalToFront(formula.body,universalArray);
      return newBodyFormula
    }

    case 'Existential' : {
      return formula;
    }

    case 'Or' : 
    case 'And' : {
      const newLeftFormula : Formula = moveUniversalToFront(formula.left,universalArray);
      const newRightFormula : Formula = moveUniversalToFront(formula.right,universalArray);
      return {
        type: formula.type,
        left: newLeftFormula,
        right: newRightFormula
      }
    }

    case 'Not' : {
      const newBodyFormula : Formula = moveUniversalToFront(formula.body,universalArray);
      return {
        type: 'Not',
        body: newBodyFormula
      }
    }

    case 'Predicate' : {
      return formula;
    }
  }
}
