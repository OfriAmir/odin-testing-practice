const calculator = require("./calculator.js")

test("has the right methods", () => {
    expect(Object.keys(calculator)).toEqual(["add", "subtract", "multiply", "divide"])
})

test("works with 2 numbers (positive or negative)", () => {
    expect(calculator.add(4, 6)).toBe(10)
    expect(calculator.add(-2, 4)).toBe(2)
    expect(calculator.subtract(4, 6)).toBe(-2)
    expect(calculator.subtract(-2, 4)).toBe(-6)
    expect(calculator.multiply(4, 6)).toBe(24)
    expect(calculator.multiply(-2, 4)).toBe(-8)
    expect(calculator.divide(4, 6)).toBe(4/6)
    expect(calculator.divide(-2, 4)).toBe(-0.5)
})

test("works with other data types (doesn't break)", () => {
    expect(calculator.add()).toBe(undefined)
    expect(calculator.add([1,2,3], [1,3,5])).toBe(undefined)
    expect(calculator.add(1)).toBe(undefined)
    expect(calculator.add("das", "ds")).toBe(undefined)
})