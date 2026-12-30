/** @param {Array} arr */
const mergeSort = (arr) => {
    if (arr.length <= 1) return arr;

    let mid = Math.floor(arr.length / 2);
    let leftArray = arr.slice(0, mid);
    let rightArray = arr.slice(mid);

    leftArray = mergeSort(leftArray);
    rightArray = mergeSort(rightArray);
    return merge(leftArray, rightArray, arr);
};

const merge = (leftArr, rightArr, originalArr) => {
    let l = 0;
    let r = 0;
    let i = 0;
    while (l < leftArr.length && r < rightArr.length) {
        if (leftArr[l] <= rightArr[r]) {
            originalArr[i] = leftArr[l];
            l++;
            i++;
        } else {
            originalArr[i] = rightArr[r];
            r++;
            i++;
        }
    }

    while (l < leftArr.length) {
        originalArr[i] = leftArr[l];
        l++;
        i++;
    }

    while (r < rightArr.length) {
        originalArr[i] = rightArr[r];
        r++;
        i++;
    }
    return originalArr;
};

console.log(mergeSort([4, 2, 9, 3, 5, 1, 7, 8]))
