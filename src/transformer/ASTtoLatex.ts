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

export const ASTtoLatex = (formula: Formula) : string => {
  switch (formula.type) {
    case 'Equivalent' : {
      let leftString : string = ASTtoLatex(formula.left);
      if(priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `\\lparen ${leftString} \\rparen`;
      }
      let rightString : string = ASTtoLatex(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `\\lparen ${rightString} \\rparen`;
      }
      return `${leftString} \\equiv ${rightString}`
    }

    case 'Implies' : {
      let leftString : string = ASTtoLatex(formula.left);
      if(priority(formula.left.type) >= priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `\\lparen ${leftString} \\rparen`;
      }
      let rightString : string = ASTtoLatex(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `\\lparen ${rightString} \\rparen`;
      }
      return `${leftString} \\rightarrow ${rightString}`
    }

    case 'Universal' : {
      let bodyString : string = ASTtoLatex(formula.body);
      if(priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1){
        bodyString = `\\lparen ${bodyString} \\rparen`;
      }
      return `\\forall ${formula.variable[0]}_{${formula.variable.slice(1)}} ${bodyString}`
    }

    case 'Existential' : {
      let bodyString : string = ASTtoLatex(formula.body);
      if(priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1){
        bodyString = `\\lparen ${bodyString} \\rparen`;
      }
      return `\\exists ${formula.variable[0]}_{${formula.variable.slice(1)}} ${bodyString}`
    }

    case 'Or' : {
      let leftString : string = ASTtoLatex(formula.left);
      if(priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `\\lparen ${leftString} \\rparen`;
      }
      let rightString : string = ASTtoLatex(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `\\lparen ${rightString} \\rparen`;
      }
      return `${leftString} \\lor ${rightString}`
    }

    case 'And' : {
      let leftString : string = ASTtoLatex(formula.left);
      if(priority(formula.left.type) > priority(formula.type) && priority(formula.left.type) != 1){
        leftString = `\\lparen ${leftString} \\rparen`;
      }
      let rightString : string = ASTtoLatex(formula.right);
      if(priority(formula.right.type) > priority(formula.type) && priority(formula.right.type) != 1){
        rightString = `\\lparen ${rightString} \\rparen`;
      }
      return `${leftString} \\land ${rightString}`
    }

    case 'Not' : {
      let bodyString : string = ASTtoLatex(formula.body);
      if(priority(formula.body.type) > priority(formula.type) && priority(formula.body.type) != 1){
        bodyString = `\\lparen ${bodyString} \\rparen`;
      }
      return `\\neg ${bodyString}`
    }

    case 'Predicate' : {
      const newString : string = formula.args.map(t => ASTtoLatexInTerm(t)).join(', ');
      return `${formula.name[0]}_{${formula.name.slice(1)}} \\lparen ${newString} \\rparen`
    }
  }
}

export const ASTtoLatexInTerm = (term: Term) : string => {
  switch (term.type) {
    case 'Variable' : {
      return `${term.name[0]}_{${term.name.slice(1)}}`
    }

    case 'Constant' : {
      return `${term.name[0]}_{${term.name.slice(1)}}`
    }

    case 'Function' : {
      const newString : string = term.args.map(t => ASTtoLatexInTerm(t)).join(', ');
      return `${term.name[0]}_{${term.name.slice(1)}} \\lparen ${newString} \\rparen`
    }
  }
}
