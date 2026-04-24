const { readFile, writeFile } = require("fs")

readFile("./contentFolder/first.txt", "utf8", (err, first) => {
    if (err) {
        console.error(err)
        return
    }

    readFile("./contentFolder/second.txt", "utf8", (err, second) => {
        if (err) {
            console.error(err)
            return
        }

        writeFile("./contentFolder/result.txt", `yo ${first} and ${second}`, (err) => {
            if (err) {
                console.error(err)
                return
            }
        })
    })
})
