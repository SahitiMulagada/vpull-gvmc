class generateUniqId {
    generateRanduniqId = function () {
        return Math.random().toString(20).substring(2, 6).toUpperCase() + parseInt(Date.now())
    }
}

module.exports = generateUniqId;