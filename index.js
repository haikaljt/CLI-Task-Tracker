import fs from "fs";

console.log("Command: ", process.argv[2]);
console.log("Value: ", process.argv[3]);

const currentDate = new Date().getDate();

const data = JSON.stringify({
  id: 1,
  description: "Clean Room",
  status: "Done",
  createdAt: currentDate,
  updatedAt: currentDate
})

fs.writeFileSync("task.json", data, (err) => {
  if (err) throw err;
  console.log("File task is created");
});

const read = fs.readFileSync('./task.json', 'utf8');

console.log(read);

