import type { Term, Formula } from "./ast.ts";

export const priority = (s : string) : number => {
  switch (s) {
    case 'Equivalent' : return 7;
    case 'Implies' : return 6;
    case 'Or' : return 5;
    case 'And' : return 4;
    case 'Universal' : return 3;
    case 'Existential' : return 3;
    case 'Not' : return 2;
    case 'Predicate' : return 1;
    default : return 0;
  }
}

export const ASTtoString = (formula: Formula) : string => {
  switch (formula.type) {
    case 'Equivalent' : {
      let leftString : string = ASTtoString(formula.left);
      if(priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `( ${leftString} )`;
      }
      let rightString : string = ASTtoString(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `( ${rightString} )`;
      }
      return `${leftString} :: ${rightString}`
    }

    case 'Implies' : {
      let leftString : string = ASTtoString(formula.left);
      if(priority(formula.left.type) >= priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `( ${leftString} )`;
      }
      let rightString : string = ASTtoString(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `( ${rightString} )`;
      }
      return `${leftString} -> ${rightString}`
    }

    case 'Universal' : {
      let bodyString : string = ASTtoString(formula.body);
      if(priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1){
        bodyString = `( ${bodyString} )`;
      }
      return `A${formula.variable}.${bodyString}`
    }

    case 'Existential' : {
      let bodyString : string = ASTtoString(formula.body);
      if(priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1){
        bodyString = `( ${bodyString} )`;
      }
      return `E${formula.variable}.${bodyString}`
    }

    case 'Or' : {
      let leftString : string = ASTtoString(formula.left);
      if(priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `( ${leftString} )`;
      }
      let rightString : string = ASTtoString(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `( ${rightString} )`;
      }
      return `${leftString} | ${rightString}`
    }

    case 'And' : {
      let leftString : string = ASTtoString(formula.left);
      if(priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `( ${leftString} )`;
      }
      let rightString : string = ASTtoString(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `( ${rightString} )`;
      }
      return `${leftString} & ${rightString}`
    }

    case 'Not' : {
      let bodyString : string = ASTtoString(formula.body);
      if(priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1){
        bodyString = `( ${bodyString} )`;
      }
      return `!${bodyString}`
    }

    case 'Predicate' : {
      const newString : string = formula.args.map(t => ASTtoStringInTerm(t)).join(', ');
      return `${formula.name}(${newString})`
    }
  }
}

export const ASTtoStringInTerm = (term: Term) : string => {
  switch (term.type) {
    case 'Variable' : {
      return term.name
    }

    case 'Constant' : {
      return term.name
    }

    case 'Function' : {
      const newString : string = term.args.map(t => ASTtoStringInTerm(t)).join(', ');
      return `${term.name}(${newString})`
    }
  }
}
