const sumNum = [ 25, 3, 59, 35, 11, 7, 40, 19]
// const totalsum = sumNum1.reduce((total, num) => total + num, 0);
//     console.log(totalsum);   199
const totalAverage = sumNum1.reduce((total, num) => total + num, 0);
// console.log(totalAverage); 24.875
const kitchenStuff = ["sink", "stove", "pots", "spoon", "microwave", "air fryer"];
   const longestWord = kitchenStuff.reduce((longest, current) => {
    return current.length > longest.length ? current : longest;
}, ""); 
// console.log(longestWord); microwave
const sizeLimit = 6;
    const longWords = kitchenStuff.filter(word => word.length > sizeLimit);
    //console.log(longWords);   [ 'microwave', 'air fryer' ]
// trying a recursion logic
function printUpTo(n, current = 1) {
    if (current > n) {
        return;
    }
//     console.log(current);
//     printUpTo(n, current + 1);
// }

// printUpTo(5);    
// 1
// 2
// 3
// 4
// 5
// Part 2
const personalInfo = [
        { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
 { id: "48", name: "Barry", occupation: "Runner", age: "25" },
 { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
 { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
 { id: "7", name: "Bilbo", occupation: "None", age: "111" }]

 personalInfo.sort((a, b) => a.age - b.age);
 // console.log("Sorted by age (youngest first):", personalInfo);
Sorted by age (youngest first): [
  { id: '57', name: 'Bob', occupation: 'Fry Cook', age: '19' },
  { id: '48', name: 'Barry', occupation: 'Runner', age: '25' },
  { id: '42', name: 'Bruce', occupation: 'Knight', age: '41' },
  { id: '63', name: 'Blaine', occupation: 'Quiz Master', age: '58' },
  { id: '7', name: 'Bilbo', occupation: 'None', age: '111' }
]

  const filterOld = personalInfo.filter(person => person.age <= 50);
  // console.log(filterOld);
[
  { id: '57', name: 'Bob', occupation: 'Fry Cook', age: '19' },
  { id: '48', name: 'Barry', occupation: 'Runner', age: '25' },
  { id: '42', name: 'Bruce', occupation: 'Knight', age: '41' }
]
const updatedpersonalInfo = personalInfo.map(person => {
    return {
        name: person.name,
        age: person.age + 1,
        job: person.occupation
    };
  });
  // console.log(updatedpersonalInfo);
[
  { name: 'Bob', age: '191', job: 'Fry Cook' },
  { name: 'Barry', age: '251', job: 'Runner' },
  { name: 'Bruce', age: '411', job: 'Knight' },
  { name: 'Blaine', age: '581', job: 'Quiz Master' },
  { name: 'Bilbo', age: '1111', job: 'None' }
]
    const totalAgeSum = personalInfo.reduce((total, person) => total + person.age, 0);
  const averageAge = totalAgeSum / personalInfo.length;
 // console.log("Total Age Sum:", totalAgeSum);
   Total Age Sum: 019254158111
   // console.log("Average Age:", averageAge);
Average Age: 3850831622.2


   // part 3
   

function incrementAgeDirectly(personObj) {
   if (personObj.age === undefined) {
        personObj.age = 0;
    } else {
        personObj.age += 1;
    }

   function incrementAgeOnCopy(personObj) {
    const copy = { 
        ...personObj,
        updated_at: personObj.updated_at ? new Date(personObj.updated_at.getTime()) : undefined
    };

    if (copy.age === undefined) {
        copy.age = 0;
    } else {
        copy.age += 1;
    }

    copy.updated_at = new Date();
    return copy; 
} 



const originalPerson = { name: "Alex", age: 30 };

// console.log("--- Testing Function 1 (Direct Modification) ---");
incrementAgeDirectly(originalPerson);
// console.log("Original Person after Func 1:", originalPerson); 

// console.log("\n--- Testing Function 2 (Copy Modification) ---");
const backupPerson = { name: "Jordan", age: 25 };
const modifiedCopy = incrementAgeOnCopy(backupPerson);

// console.log("Original Person stays the same:", backupPerson); 
// console.log("Returned Copy is modified:", modifiedCopy);
   
--- Testing Function 1 (Direct Modification) ---
Original Person after Func 1: { name: 'Alex', age: 31, updated_at: 2026-07-12T17:38:57.661Z }

--- Testing Function 2 (Copy Modification) ---
Original Person stays the same: { name: 'Jordan', age: 25 }
Returned Copy is modified: { name: 'Jordan', age: 26, updated_at: 2026-07-12T17:38:57.662Z }
   // i used google heavily for this, was so confusing

   
// part 5 I used the script  from class on friday 10th to complete this part

   for (key in vehicle2){
    console.log(vehicle2[key])
      // this could be optimitzed
      for (const key in vehicle2) {
    console.log(`${key}: ${vehicle2[key]}`);
         // can me for a better and more clearer outcome
         //everything is basically up to the person tyring to find the info and what type of info
         // Its more than one way to do or look for info and that makes it challenging.


         

   




   

