console.log("\n---------------------\nProblem Statement 2\n---------------------\n")

const prompt = require('prompt-sync')();

let StorageCapacity = parseFloat(prompt("Enter the Storage Capacity of the vehicle in litre: "));
let CurrentLevel = parseFloat(prompt("Enter the Current Level of fuel in litre: "));
let fuelPrice = parseFloat(prompt("Enter the Fuel Price per litre: "));

function fullTankPrice(StorageCapacity, CurrentLevel, fuelPrice) {

    const fuelNeeded = StorageCapacity - CurrentLevel; // CALCULATING HOW MANY LITRE NEEDED
    const cost = fuelNeeded * fuelPrice; // CALCULATING COST
    return cost;
}

const cost = fullTankPrice(StorageCapacity,CurrentLevel,fuelPrice);

if (StorageCapacity == CurrentLevel){
    console.log("\n***Tank is already Full***");
}else{
    console.log(cost);
}

