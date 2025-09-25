

var exec = require('child_process').exec;
var coffeeProcess = exec('cd android && ./gradlew clean && cd ..');

coffeeProcess.stdout.on('data', function (data) {
  console.log(data);
});
coffeeProcess.stdout.on('error', function (error) {
  console.log(error);
});
