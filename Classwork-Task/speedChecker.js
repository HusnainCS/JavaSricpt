function limitCheker(speed, limit){
    const speedingCars = speed.filter(speed => speed > limit);

    if(speedingCars.length > 0){
        return speedingCars;
    }else{
        return [0,0];
    }
}
const arr1 = [30,50,125,25,60,90];
const limit1 = 40;
console.log("Fisrt Camera Car's Speeds: ",limitCheker(arr1,limit1));

const arr2 = [20,10,15,30,35,27];
const limit2 = 40;
console.log("Second Camera Car's Speeds: ",limitCheker(arr2,limit2));

