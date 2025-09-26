console.log("Problem Statment 1: File Storage Calculation");

function fileStorage(FileSize, FileUnit, HardDrive){
    switch(FileUnit){
        case "B":
            fileSizeInBytes = FileSize/1000000000;
            result=HardDrive/fileSizeInBytes;
            console.log("Number of files that can be stored in bytes:",result);
            break;
        case "KB":
            fileSizeInKB = FileSize / 1000000;
            result=HardDrive/fileSizeInKB;
            console.log("Number of files that can be stored in kilobytes:",result);
            break;
        case "MB":
            fileSizeInMB = FileSize / 1000;
            result=HardDrive/fileSizeInMB;
            console.log("Number of files that can be stored in megabytes:",result);
            break;
        default:
            console.log("Invalid File Unit");
            return;
    }
   
}
fileStorage(250, "MB", 1);