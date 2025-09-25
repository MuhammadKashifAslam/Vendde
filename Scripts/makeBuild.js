const inquirer = require('inquirer');
var fs = require('fs');
const {once} = require('events');

var rlop = require('readline');

let selectedEnv = 'QC';
var formatted = '';
var counter = 0;
var selectedKey = '';
var selectedKeyAndroid = '';
function changeCodePush(selectedOPTION) {
  const rl2 = getInterface(getReadStream('./ios/Vendde/Info.plist'));

  formatted = '';
  switch (selectedOPTION) {
    case 'QC':
      selectedKey = 'PIdfUfF3SEA7CQ6Wno4r4o5PEBT-otAHyelBn';
      break;
    case 'BETA':
      selectedKey = 'sZ70O-WH7DW7O2IU76bX0URkqxXqG8Mb3Zt1E';
      break;
    case 'LIVE':
      selectedKey = 'ImhGgGCilbpx17zIVXeHuyRLgYjhD6HmhZBk_';

      break;
    default:
  }
  rl2.on('line', (res) => {
    if (res.search('<key>CodePushDeploymentKey</key>') !== -1) {
      counter = 1;
      formatted = formatted.concat('\n', res);
    } else if (counter === 1) {
      formatted = formatted.concat('\n', `<string>${selectedKey}</string>`);
      counter = 0;
    } else {
      counter = 0;
      formatted = formatted.concat('\n', res);
    }

    fs.writeFile('./ios/Vendde/Info.plist', formatted, 'utf8', function (err) {
      if (err) return console.log(err);
    });
  });
  rl2.on('end', function () {
    formatted = '';
    // This may not been called since we are destroying the stream
    // the first time "data" event is received
  });
  rl2.on('close', function (err) {
    rl2.close();
    formatted = '';
  });
}
const getReadStream = (link) => {
  const text = fs.createReadStream(link);
  return text;
};
const getInterface = (readstream) => {
  const rl = rlop.createInterface({input: readstream});
  return rl;
};
function changeBaseUrl(selectedOption) {
  const rl = getInterface(getReadStream('./App/Constants/BaseUrl.tsx'));

  switch (selectedOption) {
    case 'QC':
      selectedEnv = 'staginApi;';
      break;
    case 'BETA':
      selectedEnv = 'beta;';
      // code block
      break;
    case 'LIVE':
      selectedEnv = 'prod;';

      // code block
      break;
    default:
    // code block/
  }

  rl.on('line', (res) => {
    if (res.search('const BASEURL = APIURL.') !== -1) {
      // console.log(res.search('const BASEURL = APIURL.'));
      formatted = formatted.concat(
        '\n',
        `const BASEURL = APIURL.${selectedEnv}`
      );
    } else {
      formatted = formatted.concat('\n', res);
    }

    fs.writeFile(
      './App/Constants/BaseUrl.tsx',
      formatted,
      'utf8',
      function (err) {
        if (err) return console.log(err);
      }
    );
  });
  rl.on('end', function () {
    formatted = '';
    // This may not been called since we are destroying the stream
    // the first time "data" event is received
  });
  rl.on('close', async function (err) {
    rl.close();
  });
}
function changeStringsFile(selectedOption) {
  const rl = getInterface(
    getReadStream('./android/app/src/main/res/values/strings.xml')
  );

  switch (selectedOption) {
    case 'QC':
      selectedKeyAndroid = 'fWx_IwQ_C_Y7uhvhCXuL2NjGwpzDzlvs_dGP9';
      break;
    case 'BETA':
      selectedKeyAndroid = 'TfhZU1Ceq9myOL-EArFSjft6vLOHv_Pnu2Dyy';
      // code block
      break;
    case 'LIVE':
      selectedKeyAndroid = '_y7yKswV7KS9mbRrH5e9qpYXosq571cUw6wpZ';

      // code block
      break;
    default:
    // code block/
  }

  rl.on('line', (res) => {
    if (
      res.search(
        '<string moduleConfig="true" name="CodePushDeploymentKey">'
      ) !== -1
    ) {
      formatted = formatted.concat(
        '\n',
        `<string moduleConfig="true" name="CodePushDeploymentKey">${selectedKeyAndroid}</string>`
      );
    } else {
      formatted = formatted.concat('\n', res);
    }

    fs.writeFile(
      './android/app/src/main/res/values/strings.xml',
      formatted,
      'utf8',
      function (err) {
        if (err) return console.log(err);
      }
    );
  });

  rl.on('end', function () {
    formatted = '';
    // This may not been called since we are destroying the stream
    // the first time "data" event is received
  });
  rl.on('close', async function (err) {
    rl.close();
  });
}

function main() {
  inquirer
    .prompt([
      {
        type: 'list',
        name: 'Options',
        message: 'Select an ENV from below list',
        choices: ['QC', 'BETA', 'LIVE', 'Exit'],
      },
    ])
    .then(async (answers) => {
      if (answers.Options === 'Exit') {
        console.info('Thank You');
        process.exit();
      } else {
        console.info('Selected ENV:', answers.Options);
        changeBaseUrl(answers.Options);
        console.info('Your ENV is successfully changed. Thank you!');
      }
      inquirer
        .prompt([
          {
            type: 'list',
            name: 'Options',
            message: 'Do you want to change info.plist(for IOS) accordingly',
            choices: ['YES'],
          },
        ])
        .then(async (secondAnswer) => {
          if (secondAnswer.Options === 'YES') {
            changeCodePush(answers.Options);
            inquirer
              .prompt([
                {
                  type: 'list',
                  name: 'Options',
                  message:
                    'Do you want to change strings.xml(for android) accordingly',
                  choices: ['YES'],
                },
              ])
              .then(async (secondAnswer) => {
                if (secondAnswer.Options === 'YES') {
                  changeStringsFile(answers.Options);
                }
              });
          } else {
            console.info('Thank You');
            process.exit();
          }
        });
    });
}

if (require.main === module) {
  main();
}
