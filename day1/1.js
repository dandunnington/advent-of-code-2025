import fs from 'fs'
const file = process.argv[2]
let rawInput = fs.readFileSync(file).toString()

let input = rawInput.split("\n")
let numberOfZeros = 0
let dialPosition = 50

for (const index in input) {

    const line = input[index]
    const direction = line.substring(0, 1)
    const amount = parseInt(line.substring(1))

    if (direction == "R") {
        dialPosition = (dialPosition + amount) % 100
    } else if(direction == "L") {
        dialPosition = (dialPosition - amount) % 100
    } else {
        console.log(`This shouldn't happen!!! My input was ${line}`)
    }

    if(dialPosition===0) { 
        numberOfZeros++
    }
}

console.log(`The answer is ${numberOfZeros}`)
