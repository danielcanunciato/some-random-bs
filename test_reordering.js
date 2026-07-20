
const __ARR__ = [
    15,
    23,
    8,
    42
]

const __WEIGHT = {
    15: 0.2,
    23: 0.3,
    8: 0.5,
    42: 0.4
}

function specificSorting(__ARR) {
    let n = __ARR.length;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (__WEIGHT[__ARR[j]] > __WEIGHT[__ARR[j+1]]) {
                let temp = __ARR[j];
                __ARR[j] = __ARR[j+1];
                __ARR[j+1] = temp;
            }
        }
    }

    return __ARR;
}

console.log(specificSorting(__ARR__));