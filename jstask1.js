//                                                                     JS Assignment :
//                                                                    ---------------


// 1. What is the difference between var, let, and const?
       
//   * var -function scoped ,global scoped
//     Declare, Assign, Re-declare, Re-assign

//   * let - block scoped
//     Declare, Assign, Re-declare

//    *const- block scoped
//     Declare ,Can't Assign ,Can't Re-declare 

// 2. Which keyword allows redeclaration and why?

//     * var was designed before block scope existed in JavaScript. It allows redeclaration for backward compatibility.

// 3. Which keyword allows reinitialization?

//    *var and let - Both allow reassignment because their value is meant to change

// 4. Which keyword does not allow redeclaration and reinitialization?
   
//     *const - designed for fixed values, it can't be changed their value 

// 5. Why should const be used for fixed values?

//    *Makes code predictable , Improves readability , It’s a safety feature

// 6. What error occurs when redeclaring a let variable?

//    *SyntaxError -In JavaScript prevents duplicate variable names in the same block

// 7. What error occurs when reassigning a const variable?
 
//   * TypeError - we can't change the a fixed value 

// 8. Which keyword is preferred in modern JavaScript and why?
   
//    *var  - avoided  the hosting  
//    *let  - use only changing the values 
//    *const- default by using to easy 

// 9. Can const be declared without initialization? Explain.
  
//    * No its showing Error to missing the installation to const declaration 

// 10. When should var be avoided?

//    * No block scope - causes bugs , Allows redeclaration that's was avoided 

// coding section:
// ---------------
// 11. Predict the output:
// var a = 10;
// a = 20;
// var a = 30;
// console.log(a);

//  * 30 - var allows the assign and Red=-declaration 

// 12. Predict the output:
// let b = 5;
// b = 15;
// console.log(b);

// * 15  - let allows the reassignment  

// 13. Identify the error:
// let x = 10;
// let x = 20;

// *syntaxError - let Does Not allowed the redeclaration . for the same name variable can't assign here 

// 14. Identify the error:
// const y = 50;
// y = 100;

// *TypeError - const does not allowed the reassignment so that through the error 


// 15. Write a program using var to show redeclaration.

//     *var name = "Rakesh";
//      var name = "Kumar";     

//      console.log(name);
   
//   output:
// --------- 
//    Kumar
 
//  => var -we can reassignment and  redeclaration also .

// 16. Write a program using let to show reinitialization.

//    *  let rate = 90;
//           rate = 50 
      
//       console.log(rate);

// output:
// -------
// 50

// => let can we reassignment for that it will take second variable value .

// 17. Write a program using const and explain why value cannot change.

//     * const score = 2222;
//             score = 9090;
//         console.log (score)
     
//  output:
// --------
//  TypeError - In const variable can't be changed the their fixed value .once assigned the value 
    
// 18. Convert var to let where applicable.

//    *var age = 20;
//         age = 25;
//     console.log(age);

//  convert:
// ----------

//    *let age = 20;
//         age = 25;
//     console.log(age);
 
// => Only reassignment and let is safer then var .
  
// 19. Convert var to const where applicable.

//    * var car = Volvo ;
//          car = scoda ;

//      console.log (car);
     
//   convert:
// ------------
   
//    const  car = Volvo ;
//           car = Scoda ;
    
//        console.log (car);

//   => for here we can convert only declaring the variable var to const .    
 
// 20. Write your own example for var, let, and const.

//     * var color = red;
//          color = gold;
//       var color = yellow;
 
//  console.log(color);

// output:
// -------
//   yellow
   
//    * let country = India;
//          country = Luxembourg;

//     console.log (country);

// output:
// -------
//  Luxembourg 
   
//    *const birthday = 2001;
//      console.log(birthday);


//  output :
// ---------
//   2001


