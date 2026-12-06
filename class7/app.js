

// let words = ["js" , "is" , "very" , "useful"];
// let sentence = words.reduce((acc , word) => {return acc + " " + word}, "");

// console.log(sentence);

// Output: js is very useful

// =============================================================

// let numbers = [10 , 50 , 20 , 80 , 30];
// let max = numbers.reduce((acc , num) =>
//     {return num > acc ? num:acc} , numbers[0]);

// console.log(max)

// Output: 80

// =============================================================

// let numbers = [1 , 2 , 2 , 3 , 1 , 2 , 4]
// let count = numbers.reduce((acc , num) =>
//     {acc[num] = (acc[num] || 0) + 1
//         return acc} , {}
// );

// console.log(count)

// Output: { '1': 2, '2': 3, '3': 1, '4': 1 }

// =============================================================

// let students = [
//     {name: "Ali" , score: 18},
//     {name: "Sara" , score: 14},
//     {name: "Mani" , score: 17},
//     {name: "Reza" , score: 10},
// ];

// let total = students.filter(student => student.score >= 15)
//     .map(student => student.score)

// console.log(total)

// Output: [ 18, 17 ]

// =============================================================

// let numbers = [1 , 2 , 3];
// numbers.push(4);

// console.log(numbers)

// Output: [ 1, 2, 3, 4 ]

// =============================================================

// let numbers = [1 , 2 , 3];
// let newNumbers = numbers.concat(4);

// console.log(numbers);
// console.log(newNumbers);

// Output:
// [ 1, 2, 3 ]
// [ 1, 2, 3, 4 ]

// =============================================================

// let numbers = [1 , 2 , 3];
// let newNumbers = [...numbers , 4];

// console.log(numbers);
// console.log(newNumbers);

// Output:
// [ 1, 2, 3 ]
// [ 1, 2, 3, 4 ]

// =============================================================

// let numbers = [1 , 2 , 3 , 4];
// let newNumbers = numbers.map(num => {return num == 2 ? 20:num})

// console.log(numbers)
// console.log(newNumbers)

// Output:
// [ 1, 2, 3, 4 ]
// [ 1, 20, 3, 4 ]

// =============================================================

// console.log("program running...");

// setTimeout(() => {console.log("status: 200")} , 3000); // 3000ms -> 3s

// console.log("program shutting down...")

// Output:
// program running...
// program shutting down...
// status: 200

// =============================================================

// function getData(callback) {
//     setTimeout(() => {callback()} , 3000) // 3000ms -> 3s
// };
// function showMassage() {console.log("status: 200")};

// getData(showMassage)

// Output: status: 200

// =============================================================

