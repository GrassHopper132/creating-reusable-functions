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
