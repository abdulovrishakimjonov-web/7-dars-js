// 1

// const son = ( a, b, operator) => {
//     switch (operator) {
//         case "+":
//             console.log(a + b);
//             break;
//         case "-":
//            console.log(a - b); 
//            break;
//             case "*":
//            console.log(a * b); 
//            break;
//             case "/":
//            console.log(a / b); 
//            break;
//         default:
//           console.log("bunday son mavjud emas")
//     }
// }

// son(4, 5, "+")

// 2

// function tubTekshir(n) {
//   if (n <= 1) return "Yo'q";

//   for (let i = 2; i <= Math.sqrt(n); i++) { 
//     if (n % i === 0) {
//       return "Yo'q";
//     }
//   }
//   return "Ha";
// }

// console.log(tubTekshir(11, 20, 10));
//hasan aka Math.sqrt(n) nima degan savol bergan edingiz va shni endi o`ganib chiqdim bu kiritilgan soni kvadratni qaytardi

// 3

// function teskari(n) {
//   let str = n.toString();

//   let reversedStr = str.split('').reverse('').join('');

//   return parseInt(reversedStr);
// }

// console.log(teskari(1234)); 


// 5

// function teskari(n) {
//   let str = n.toString();

//   let reversedStr = str.split('').reverse('').join('');

//   return parseInt(reversedStr);
// }

// console.log(teskari(123)); 

// 6

// function son(n) {
//   let a = 0, b = 1;        
//   let resu = [];    

//   for (let i = 0; i < n; i++) {
//     resu.push(a);          
//     let next = a + b;        
//     a = b;                 
//     b = next;            
//   }
//   return resu;     
// }
// console.log(son(10)); 




