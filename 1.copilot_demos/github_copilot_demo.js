function areArraysEqual(array1, array2) {
	// Check if the lengths of both arrays are equal
	if (array1.length !== array2.length) {
		return false;
	}
	
	// Sort both arrays
	const sortedArray1 = array1.slice().sort();
	const sortedArray2 = array2.slice().sort();
	
	// Compare elements of both sorted arrays
	for (let i = 0; i < sortedArray1.length; i++) {
		if (sortedArray1[i] !== sortedArray2[i]) {
			return false;
		}
	}
	
	return true;
}

// Example usage
const array1 = [1, 2, 3, 4];
const array2 = [4, 3, 2, 1];
console.log(areArraysEqual(array1, array2));  // Output: true

const array3 = [1, 2, 3, 4];
const array4 = [1, 2, 3, 5];
console.log(areArraysEqual(array3, array4));  // Output: false