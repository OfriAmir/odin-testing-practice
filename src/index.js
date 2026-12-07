function capitalize(str) {
    if (typeof str === "string") return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

module.exports = capitalize


