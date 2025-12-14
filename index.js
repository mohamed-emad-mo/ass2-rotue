// //Assignment 2

// //question 1

// const path = require("node:path");

// console.log({ __dirname });
// console.log({ __filename });

// //question 2

// console.log(path.basename(__dirname));

// //question 3

// const input ={ dir:"/folder",name:"app", ext:".js" };

// const fullPath=path.join(input.dir,input.name+ input.ext);

// console.log(fullPath);

// //question 4

// console.log(path.extname(__filename));

// //question 5

// console.log(path.format({
//     ext: "js",
//     name: "index",
//   })
// );
// //question 6
// console.log(path.isAbsolute("C:\\Users\\ASUS\\OneDrive\\سطح المكتب\\section 5"));

// //question 7
// console.log(path.join(__dirname, "main.js"));


// //question 8
// console.log(path.resolve("config/.env"));
// //question 9

// function joinTwoPaths(path1, path2) {
//   return path.join(path1, path2);
// }
// console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// //question 10

// // const fs = require("fs");
// // fs.unlink("/path/to/file.txt", () => {
// //   console.log("The file.txt is deleted.");
// // });

// //question 11   

// // function createFolder() {
// //   fs.mkdirSync("newFolder");
// //   console.log("Success");
// // }
// // createFolder();

// //question 12

// // const EventEmitter = require("events");

// // const emitter = new EventEmitter();

// // emitter.on("start", () => {
// //   console.log("Welcome event triggered!");
// // });

// // emitter.emit("start");

// //question 13

// // const EventEmitter = require("events");
// // new EventEmitter()
// //   .on("login", (username) => console.log(User logged in: ${username}))
// //   .emit("login", "Ahmed");

// //question 14

// // const fs = require("fs");
// // console.log(fs.readFileSync("./index.js", "utf8"));

// //question 15
// // const fs = require("fs");
// // fs.writeFile("./async.txt", "Async save", () => {});

// // question 16
// // const fs = require("fs");
// // console.log(fs.existsSync("./async.txt"));

// // question 17


// const os = require("os");

// function getOSInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getOSInfo());