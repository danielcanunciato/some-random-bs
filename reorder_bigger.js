let rNums = [ 5, 25, 15, 923, 51, 23, 12, 3, 1, 18359315, 35913, 124, 315 ];

/*
failed swammping attempt
function reorder_to_bigger(__ARRAY) {
    let getArr = __ARRAY;

    for (var x = 0; x < getArr.length; x++) {
        for (var y = x + 1; y < getArr.length; y++) {
            if (getArr[x] > getArr[y]) {
                const [z] = getArr.splice(y, 1);

                console.log(z)

                getArr.splice(y, 0, z);
            }
        }
    }

    return getArr;
}
*/

let arrLetters = ["f", "c", "z", "s", "m", "p", "a", "x", "y", "w", "l", "e", "x"];

let arrValues = {
    "a" : 1,
    "b" : 2,
    "c" : 3,
    "d" : 4,
    "e" : 5,
    "f" : 6,
    "g" : 7,
    "h" : 8,
    "i" : 9,
    "j" : 10,
    "k" : 11,
    "l" : 12,
    "m" : 13,
    "n" : 14,
    "o" : 15,
    "p" : 16,
    "q" : 17,
    "r" : 18,
    "s" : 19,
    "t" : 20,
    "u" : 21,
    "v" : 22,
    "w" : 23,
    "x" : 24,
    "y" : 25,
    "z" : 26,
}

function letterSort(arr) {
    let n = arr.length;
    let lv = arrValues;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (arrValues[arr[j]] > arrValues[arr[j+1]]) {
                let temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }

    return arr;
}

function bubbleSort(arr) {
    let n = arr.length;

    // RUN FOR LOOP FOR THE ENTIRE ARRAY CONSTANTLY
    for (let i = 0; i < n; i++) {

        // LOOP EACH NUMBER IN THE ARRAY
        for (let j = 0; j < n -1; j++) {

            // COMPARE CURRENT NUMBER WITH THE NEXT ONE TO SEE IF THE NEXT NUMBER IS SMALLER
            if (arr[j] > arr[j + 1]) {
                // IF THE NEXT NUMBER IS SMALLER

                let temp = arr[j]; // SAVE CURRENT NUMBER AS A TEMPORARY VARIABLE
                arr[j] = arr[j + 1]; // TURN CURRENT INDEX'S VALUE INTO NEXT INDEX'S VALUE
                arr[j + 1] = temp; // TURN THE NEXT INDEX'S VALUE INTO CURRENT INDEX'S VALUE

                // FINALLY SUCCEDING THE VALUE SWAPPING
            }
        }
    }

    // FINALLY RETURN TRANSFORMED ARRAY
    return arr;
}

console.log(letterSort(arrLetters))