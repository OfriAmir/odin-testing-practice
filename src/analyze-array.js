function analyzeArray(arr) {
    if (!Array.isArray(arr)) return
    if (arr.some(item => typeof item !== "number")) return
    arr.sort((a,b) => a - b)
    const sum = arr.reduce((accumulator, item) => accumulator + item)
    const average = sum/arr.length
    return {
        average: average,
        min: arr.at(0),
        max: arr.at(-1),
        length: arr.length
    }
}

module.exports = analyzeArray