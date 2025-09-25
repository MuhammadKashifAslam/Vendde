const goToScreen = {
  pipeLine: 'PipeLine',
  settings: 'Settings',
  accountContentScreen: 'AccountContentScreen',
  connectedAccountScreen: 'ConnectedAccountScreen',
  notificationSettingScreen: 'NotificationSettingScreen',
  personalDetailScreen: 'PersonalDetailScreen',
  muverPipelineFirst: 'MuverPipelineFirst',
  muverPipelineGarage: 'PipeLineGarage',
  muvologistPipelineFirst: 'MuvologistPipelineFirst',
  muverSchoolDetail: 'MuverSchoolDetail',
  marketPlace: 'marketPlace',
  marketPlaceHome: 'MarketPlaceHome',
  chat: 'Chat',
  myCars: 'MyCars',
  myProfile: 'MyProfile',
  reviews: 'Reviews',
  scanVinScreen: 'ScanVinScreen',
  UserActivation: 'UserActivation',
  signUp: 'signUp',
};

const config = {
  screens: {
    BottomTab: {
      screens: {
        MuverPipeline: {
          screens: {
            MuverPipelineFirst: goToScreen.muverPipelineFirst,
            MuverPipelineGarage: goToScreen.muverPipelineGarage + '/:id',
          },
        },

        Settings: {
          screens: {
            Settings: goToScreen.settings,
            AccountContentScreen: goToScreen.accountContentScreen,
            ConnectedAccountScreen: goToScreen.connectedAccountScreen,
            NotificationSettingScreen: goToScreen.notificationSettingScreen,
          },
        },
        MuverSchoolDetail: goToScreen.muverSchoolDetail,
        Home: {
          screens: {
            MarketPlace: goToScreen.marketPlaceHome,
            Chat: goToScreen.chat,
            MyCars: goToScreen.myCars,
            MyProfile: {
              screens: {
                ProfileInfo: goToScreen.myProfile,
                Reviews: goToScreen.reviews,
              },
            },
          },
        },
      },
    },
    ListingVehicleDetails: goToScreen.marketPlace + '/:vehicle',
    PersonalDetailScreen: goToScreen.personalDetailScreen,
    ScanVinScreen: goToScreen.scanVinScreen,
    AccountVerify: goToScreen?.UserActivation + '/:activationLink',
    SignUpScreen: goToScreen.signUp,
  },
};

const DeepLinks = {
  prefixes: [
    'https://vendde.com',
    'https://staging.vendde.com',
    'vendde://',
    'vendde.com',
  ],
  config,
};

// for marketPlace /001149-2019-Hyundai-Kona

const demoLinks = [
  'npx uri-scheme open vendde://PipeLine --ios',
  `npx uri-scheme open vendde://${goToScreen.settings} --ios`,
];

// npx uri-scheme open vendde://Settings --ios
//https://staging.vendde.com/UserActivation?q=08Ga1bLTpEz16S%2FMFGvncgjncjZ5qPUY90qDS8VVk9OAbMT9xl%20Yr3DhQvsd5okyDkFc363Z5vBduLkDn9dG6gAYkayDOGwWdHkvP0khT8ihkPOj73zK68%2FPzuowJHEL
export {DeepLinks};

//  You can test deepLinks with these urls
// https://vendde.com/PipeLine
// https://vendde.com/Settings
// https://vendde.com/AccountContentScreen
// https://vendde.com/ConnectedAccountScreen
// https://vendde.com/NotificationSettingScreen
// https://vendde.com/PersonalDetailScreen
// https://vendde.com/MuverPipelineFirst
// https://vendde.com/PipeLineGarage
// https://vendde.com/MuvologistPipelineFirst
// https://vendde.com/MuverSchoolDetail
// https://vendde.com/MarketPlace
// https://vendde.com/Chat
// https://vendde.com/MyCars
// https://vendde.com/MyProfile
// https://vendde.com/Reviews
// https://vendde.com/ScanVinScreen

// {
//   "stale": false,
//   "type": "stack",
//   "key": "stack-no2jBy3pIF3i40pmomTrl",
//   "index": 0,
//   "routeNames": [
//           "SignInScreen",
//           "AccountVerify",
//           "SignUpScreen",
//           "ForgotPasswordScreen"
//   ],
//   "routes": [
//           {
//                   "key": "SignInScreen-UjTnBJyBMwC1eam3Dofzk",
//                   "name": "SignInScreen"
//           }
//   ]
// }
