export function analyzeArray(array) {
    const average = array.reduce((acc, current) => acc + current, 0) / array.length;
    const length = array.length;
    const min = Math.min.apply(Math, array);
    const max = Math.max.apply(Math, array);

    const obj = {
        average: average,
        length: length,
        min: min,
        max: max
    };
    return obj;
}