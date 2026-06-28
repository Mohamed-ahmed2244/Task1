function Sorted(arr) {
  for (let i = 0; arr.lenght; i++) {
    if (arr[i] > arr[i + 1]) return false;
  }

  return true;
}
console.log(Sorted([1, 2, 3, 4]));
console.log(Sorted([1, 5, 3, 7]));

//Q2 Greater
function Greater(arr, value) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > value) {
      res.push(arr[i]);
    }
  }

  return res;
}
console.log(Greater([2, 7, 5, 9, 1], 5));

//Q3 plusOne
function plusOne(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;

      return digits;
    }

    digits[i] = 0;
  }

  digits.unshift(1);

  return digits;
}
console.log(plusOne([1, 2, 3]));
console.log(plusOne([9]));

//Q4 removeDuplicates
function removeDuplicates(nums) {
  let k = 1;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] != nums[i - 1]) {
      nums[k] = nums[i];
      k++;
    }
  }

  return k;
}
let nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4];

let k = removeDuplicates(nums);

console.log(k);
console.log(nums);
