import {Images} from '../Themes';
const EMPTY_List_MESSAGE = {
  NO_INTERNET_ACCESS: {
    heading: 'No Internet Access',
    details: 'It appears you are not connected to the internet',
    // imageSource: 'error',
  },

  NO_NOTIFICATION: {
    heading: '',
    details: 'You currently have no notifications',
    imageSource: Images.fillBell,
  },

  NO_SEARCH_ITEM: {
    heading: 'Searched Item Not Found !',
    details: 'Nothing matched with the searched item',
    imageSource: ' notFound',
  },

  NO_QUICK_FILTER_RESULT: {
    heading: 'There are no Restaurants !',
    details:
      'Oops ! Currently there are no Restaurants that match your choice.',
    imageSource: ' notFound',
  },

  NO_SAVED_ADDRESSES: {
    heading: "You don't have any saved addresses",
    details:
      "Saved addresses are shown here,you can add new address by tapping  'Add a new address'",
    imageSource: ' address',
  },

  NO_ORDERS: {
    heading: 'There are no items in this section',
    details: 'Oops ! I think you havent ordered anything yet ! ',
    imageSource: ' notFound',
  },

  NO_LOCATION_ACCESS: {
    heading: 'Location permission not granted \nTap here to set location',
    details:
      'Oops ! An error occured while getting your location,\nHere are some fixes\n\n1: check your internet connection        \n2: Turn in location from settings       \n3: Allow app to access your location',
    imageSource: ' address',
  },

  NO_RESTAURANT_NEAR_YOU: {
    heading: 'No Restaurants found near you',
    details:
      'Oops ! Currently there are no restaurants available near your location.',
    imageSource: ' notFound',
  },

  NO_DATA: {
    heading: 'No Data',
    details: 'Oops ! Currently there is no data available in this section',
    // imageSource: {uri: 'https://pic.onlinewebfonts.com/svg/img_403638.png'},
  },

  NO_ALERTS: {
    heading: 'You don’t have any alerts set up. ',
    details: 'Oops ! Currently there is no alerts set up ',
  },
  NO_MEMBERS: {
    heading: 'No member with this name exists. ',
    details: 'Oops ! Currently there is no alerts set up ',
  },

  EMPTY_PIPELINE: {
    heading: 'There are no vehicles in ',
    pipeLine: true,
    details:
      'Encourage them to upload their vehicle using the chat! Be prepared to help out if they have difficulties.Once uploaded, member can sell, trade or consign at their discretion.',
  },
  EMPTY_PIPELINE_INPROCESS: {
    heading: ' Nothing in Processing.',
    pipeLine: true,
    details:
      'Member has not yet started the purchase process. If they have vehicles saved in their favourites, encourage them to start down the funnel to see if they can find an appropriate payment. Share some links to listings they may be interested in.',
  },
  EMPTY_PIPELINE_FAV: {
    pipeLine: true,
    details: 'has yet to favourite any vehicles.',
  },
};

export {EMPTY_List_MESSAGE};
