const analyzeArray = require("./analyze-array.js")

test("Accept only an array of numbers as argument", () => {
    expect(analyzeArray()).toBe(undefined)
    expect(analyzeArray(12345)).toBe(undefined)
    expect(analyzeArray("12345")).toBe(undefined)
    expect(analyzeArray([2, "hi", 1, "aga"])).toBe(undefined)
})

test("Obvious use case", () => {
    expect(analyzeArray([1,8,3,4,2,6]))
    .toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
    expect(analyzeArray([8, 4, 2, 4, 0, 9, 4.5]))
    .toEqual({
        average: 4.5,
        min: 0,
        max: 9,
        length: 7
    })
})

