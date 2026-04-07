// Amaliyot
// N_1
// function minimumTotal(triangle) {
//   const n = triangle.length;
//   const dp = [...triangle[n - 1]];
//   for (let i = n - 2; i >= 0; i--) {
//     for (let j = 0; j <= i; j++) {
//       dp[j] = triangle[i][j] + Math.min(dp[j], dp[j + 1]);
//     }
//   }
//   return dp[0];
// }
// const triangle = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]];
// console.log(minimumTotal(triangle));

// N_2
// function sortNumbersAndOthers(arr) {
//   const sorted = arr
//     .filter((item) => typeof item === "number")
//     .sort((a, b) => a - b);
//   const otherArr = arr.filter((item) => typeof item !== "number");
//   return { sorted, otherArr };
// }
// const input2 = [1, null, 4, false, 33, 44, 2, true];
// const result2 = sortNumbersAndOthers(input2);
// console.log("sorted", result2.sorted);

//  Uyga vazifa

// 1-masala
// function findClosestPair(arr, R) {
//   if (arr.length < 2) return null;
//   let closestPair = [arr[0], arr[1]];
//   let minDiff = Math.abs(arr[0] + arr[1] - R);
//   for (let i = 1; i < arr.length - 1; i++) {
//     let currentSum = arr[i] + arr[i + 1];
//     let currentDiff = Math.abs(currentSum - R);
//     if (currentDiff < minDiff) {
//       minDiff = currentDiff;
//       closestPair = [arr[i], arr[i + 1]];
//     }
//   }
//   return closestPair;
// }
// console.log(findClosestPair([21, 43, 11, 3, 45, 4, 32, 54], 35));

// 2 -masala
// function increaseEvenByFirstEven(arr) {
//   const firstEven = arr.find((num) => num % 2 === 0);
//   if (firstEven === undefined) return arr;
//   return arr.map((num) => (num % 2 === 0 ? num + firstEven : num));
// }
// console.log(increaseEvenByFirstEven([1, 4, 5, 2, 33, 1, 8, 22]));

// 3-masala
// function increaseOddByLastOdd(arr) {
//   let lastOdd;
//   for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 2 !== 0) {
//       lastOdd = arr[i];
//       break;
//     }
//   }
//   if (lastOdd === undefined) return arr;
//   return arr.map((num) => (num % 2 !== 0 ? num + lastOdd : num));
// }
// console.log(increaseOddByLastOdd([2, 55, 2, 21, 44, 3]));

// 4-masala
// function swapMaxAndMin(arr) {
//   if (arr.length === 0) return arr;
//   let minIdx = 0;
//   let maxIdx = 0;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) minIdx = i;
//     if (arr[i] > arr[maxIdx]) maxIdx = i;
//   }
//   let newArr = [...arr];
//   [newArr[minIdx], newArr[maxIdx]] = [newArr[maxIdx], newArr[minIdx]];
//   return newArr;
// }
// console.log(swapMaxAndMin([23, 43, 12, 56, 64]));

// 5-masala
// function zeroBetweenMaxAnd(arr) {
//   if (arr.length < 3) return arr;
//   let minIdx = 0;
//   let maxIdx = 0;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < arr[minIdx]) minIdx = i;
//     if (arr[i] > arr[maxIdx]) maxIdx = i;
//   }
//   let start = Math.min(minIdx, maxIdx);
//   let end = Math.max(minIdx, maxIdx);
//   return arr.map((num, idx) => (idx > start && idx < end ? 0 : num));
// }
// console.log(zeroBetweenMaxAndMin([2, 54, 4, 11, 1, 34, 11]));

// 6-masala
// function reverseBetweenMaxAndMin(arr) {
//     if (arr.length < 3) return arr;
//     let minIdx = 0, maxIdx = 0;
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < arr[minIdx]) minIdx = i;
//         if (arr[i] > arr[maxIdx]) maxIdx = i;
//     }
//     let start = Math.min(minIdx, maxIdx);
//     let end = Math.max(minIdx, maxIdx);
//     let middle = arr.slice(start + 1, end).reverse();
//     return [...arr.slice(0, start + 1), ...middle, ...arr.slice(end)];
// }
// console.log(reverseBetweenMaxAndMin([2, 54, 4, 11, 1, 34, 11]));

// 7-masala
// function removeNumber(arr, k) {
//     return arr.filter((_, idx) => idx !== k);
// }
// console.log(removeNumber([54, 23, 65, 12], 1));

// 8-masala
// function removeDuplicate(arr) {
//     return arr.filter((num, idx) => num !== arr[idx - 1]);
// }
// console.log(removeDuplicate([12, 43, 23, 54, 12]));

// 9 -masala
// function threeElements(arr) {
//     const counts = {};
//     arr.forEach(num => counts[num] = (counts[num] || 0) + 1);
//     const result = [];
//     const seen = new Set();
//     arr.forEach(num => {
//         if (counts[num] >= 3 && !seen.has(num)) {
//             result.push(num);
//             seen.add(num);
//         }
//     });
//     return result;
// }
// console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

// 10-masala
// function arrayIndexSum(arr) {
//     return arr.reduce((sum, num, idx) => num % 2 === 0 ? sum + idx : sum, 0);
// }
// console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));
