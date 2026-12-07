const capitalize = require("./index")

test("import works", () => {
    expect(capitalize).toBeDefined()
})

test("works with all lowercase english letters", () => {
    expect(capitalize("hello world")).toBe("Hello world")
})

test("works with all Uppercase english letters", () => {
    expect(capitalize("HELLO WORLD")).toBe("Hello world")
})

test("works with a mix of Uppercase, lowercase, numbers and special characters", () => {
    expect(capitalize("hE11o, wor!d")).toBe("He11o, wor!d")
})

test("works with other data types (doesn't break)", () => {
    expect(capitalize()).toBe(undefined)
    expect(capitalize([1,2,3])).toBe(undefined)
    expect(capitalize(1)).toBe(undefined)
})