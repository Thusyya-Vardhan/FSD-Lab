const fs = require("fs");

try {
    // 1. Write file
    fs.writeFileSync("sample.txt", "Hello Node.js!");
    console.log("File created.");

    // 2. Read file
    const data = fs.readFileSync("sample.txt", "utf8");
    console.log("File Content:", data);

    // 3. Append data
    fs.appendFileSync("sample.txt", "\nAppended Text.");
    console.log("Data appended.");

    // 4. Rename file
    fs.renameSync("sample.txt", "newSample.txt");
    console.log("File renamed.");
} catch (err) {
    console.log(err);
}