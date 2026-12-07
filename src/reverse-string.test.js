const reverseString = require("./reverse-string.js")

test("Reverses string", () => {
    expect(reverseString("Hello World!")).toBe("!dlroW olleH")
})

test("works with other data types (doesn't break)", () => {
    expect(reverseString()).toBe(undefined)
    expect(reverseString([1,2,3])).toBe(undefined)
    expect(reverseString(1)).toBe(undefined)
})