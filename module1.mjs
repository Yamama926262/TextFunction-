import ui ,{a , b} from './module2.mjs'
//we can used in ui place and it will give what is exported from the file from which you are importing.
console.log(ui);

// a and b are real constant which are not default in export from module2 file and there name can't be changed like default export
console.log(a);
console.log(b);