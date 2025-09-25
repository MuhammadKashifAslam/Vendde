let newArr = [
  {
    id: 110249,
    path: 'https://venddeappbucket.s3.amazonaws.com/3BDF11D72C4F42F3944280BCD83C0E15',
    angle: 11,
    garageId: 6078,
  },
];

let carOverLays = [
  {
    placeHolder: 43,
    angle: 1,
    image: {
      uri: 'https://venddeappbucket.s3.amazonaws.com/3BDF11D72C4F42F3944280BCD83C0E15',
    },
    heading: 'Driver side profile',
    text: 'Line up your camera with the height of the driver’s door handle.',
  },
  {
    placeHolder: 44,
    angle: 2,
    image: null,
    heading: '3/4 Front - Driver Side',
    text: 'Stand approximately 45º from the side profile.',
  },
  {
    placeHolder: 45,
    angle: 3,
    image: null,
    heading: 'Front of vehicle',
    text: 'Lower the camera’s height to the approximate level of the door handles.',
  },
  {
    placeHolder: 46,
    angle: 4,
    image: null,
    heading: '3/4 Front - Passenger Side',
    text: 'Stand approximately 45º from the side profile.',
  },
  {
    placeHolder: 47,
    angle: 5,
    image: null,
    heading: 'Passenger Side Profile',
    text: 'Line up your camera with the height of the door handle.',
  },
  {
    placeHolder: 48,
    angle: 6,
    image: null,
    heading: '3/4 Rear - Passenger Side',
    text: 'Stand approximately 45º from the side profile.',
  },
  {
    placeHolder: 49,
    angle: 7,
    image: null,
    heading: 'Rear Of Vehicle',
    text: 'Line up the camera with the taillights.',
  },
  {
    placeHolder: 50,
    angle: 8,
    image: null,
    heading: 'Trunk',
    text: 'Before snapping away, be sure to remove any junk from your trunk.',
  },
  {
    placeHolder: 51,
    angle: 9,
    image: null,
    heading: '3/4 Rear + Driver Side',
    text: 'Stand approximately 45º from the side profile.',
  },
  {
    placeHolder: 52,
    angle: 10,
    image: null,
    heading: 'Rear Wheel - Driver Side',
    text: 'You’ll wanna drop it low for these ones. ',
  },
  {
    placeHolder: 53,
    angle: 11,
    image: null,
    heading: 'Front Wheel - Driver Side',
    text: 'You’ll wanna drop it low for these ones. ',
  },
  {
    placeHolder: 54,
    angle: 12,
    image: null,
    heading: 'Driver Side Interior',
    text: 'Capture the interior of the vehicle by standing outside with the door open. Use the steering wheel to guide your camera placement.',
  },
  {
    placeHolder: 55,
    angle: 13,
    image: null,
    heading: 'Driver’s POV',
    text: 'If sitting in the driver’s seat doesn’t allow for a wide enough view, try sitting in the backseat and place your camera along the driver’s headrest, then aim slightly downwards.',
  },
  {
    placeHolder: 56,
    angle: 14,
    image: null,
    heading: 'Dashboard',
    text: 'You’ll need to shoot through the steering wheel for this one. Place camera on top of the centre portion of the steering wheel for extra stability.The vehicle must be running in this photo.',
  },
  {
    placeHolder: 57,
    angle: 15,
    image: null,
    heading: 'Centre Console - Screen',
    text: 'Take a picture of the back up cam if applicable.If your vehicle has no screen, take a picture of your radio and climate controls.',
  },
  {
    placeHolder: 58,
    angle: 16,
    image: null,
    heading: 'Driver Seat Profile',
    text: 'With the driver door open, stand outside the vehicle and take a side view image of the driver seat. This helps determine the options for seating controls.',
  },
  {
    placeHolder: 59,
    angle: 17,
    image: null,
    heading: 'Headliner / Sunroof',
    text: 'From a low angle, capture the front seats, the headliner and sunroof (if applicable).',
  },
  {
    placeHolder: 60,
    angle: 18,
    image: null,
    heading: 'Back Seats',
    text: 'From outside the vehicle, capture the back seats.',
  },
  {
    placeHolder: 61,
    angle: 19,
    image: null,
    heading: 'Centre Console From Back Seat',
    text: 'Capture the area between the front seats.Importantareas to highlight in the centre console are the shifter, the number of available cup holders and storage space for keys and cell phones.',
  },
  {
    placeHolder: 62,
    angle: 20,
    image: null,
    heading: 'Engine Bay',
    text: 'Positioning your camera at a higher angle provides a better view of all the engine’s components.',
  },
];

let listLength = carOverLays?.length;
newArr = carOverLays?.map((item, index) => {
  if (index < listLength) {
    const found = newArr.find((uploadedImageItem) => {
      return uploadedImageItem?.angle === item?.angle;
    });

    if (found) {
      let image = {
        uri: found?.path || found?.uri || found?.image?.uri,
      };

      if (image?.uri) {
        item.image = image;
      }
    } else {
    }

    return item;
  }

  if (index === listLength) {
    return item;
  }
});

console.log(JSON.stringify(newArr, null, 8));

return;
let images = [
  {
    placeHolder: 43,
    angle: 1,
    image: {
      uri: 'https://venddeappbucket.s3.amazonaws.com/EA3C3EF1D21C49A4BEE98A0EB511552C',
    },
    heading: 'Driver side profile',
    text: 'Line up your camera with the height of the driver’s door handle.',
  },
  {
    id: 0,
    path: 'https://venddeappbucket.s3.amazonaws.com/38A2B982DF644F6599A9B106EB54B2F1',
    angle: 3,
    garageId: 6028,
    name: 56025,
    isActive: false,
    isDefault: false,
    garage: null,
    isDeleted: false,
    createdBy: null,
    updatedBy: null,
    createdDate: '0001-01-01T00:00:00',
    updatedDate: null,
  },
  {
    id: 0,
    path: 'https://venddeappbucket.s3.amazonaws.com/30C1E561E68249B68A3AA4577DDB7A2A',
    angle: 4,
    garageId: 6028,
    name: 6128,
    isActive: false,
    isDefault: false,
    garage: null,
    isDeleted: false,
    createdBy: null,
    updatedBy: null,
    createdDate: '0001-01-01T00:00:00',
    updatedDate: null,
  },
];

images?.map((item, index) => {
  if (item?.image) {
    item.path = item?.image?.uri;
  }
  console.log(JSON.stringify(item, null, 8));
  return item;
});

return;
let moment = require('moment');
let data = {
  id: 2,
  eventType: 1,
  eventCode: 'EVT-002',
  title: 'Webinar',
  descritpion:
    'Learn more about becoming a Venddor by signing up to view a quick 15 minute webinar',
  content: 'Next Session begins in ',
  url: '',
  isActive: true,
  reminderCount: 0,
  reminderInterval: 0,
  startDate: '2022-11-21T00:00:00',
  endDate: '2022-11-18T00:00:00',
  startTime: '18:54:10',
  endTime: '19:59:10',
  hoursRemaining: 9,
  minutesRemaining: 22,
};
// if (data?.startDate) {
//   let date = data?.startDate?.split('T')[0] + 'T' + data?.startTime;
//   data.remainingTime = moment(date);
//   console.log(JSON.stringify(date, null, 8));
// }

let alteredData = data;

if (alteredData?.startDate) {
  alteredData.remainingTime = new Date(
    alteredData?.startDate?.split('T')[0] + 'T' + alteredData?.startTime
  );
}

return;

const oneApiCalls = async () => {
  // const res = await fetch('https://reactnative.dev/movies.json').then(
  //   (response) => response.json()
  // );

  // const res = await fetch('https://mywebsite.com/mydata.json');

  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/1`).then(
    (response) => response.json()
  );
  console.log(res);
  return res;
};

const multipleApiCalls = async () => {
  const ids = new Array(100).fill(1); // Array of ids
  const responses = await Promise.all(
    ids.map(async (id) => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      ).then((response) => response.json()); // Send request for each id

      return res;
    })
  );

  console.log(JSON.stringify(responses, null, 8));
};
multipleApiCalls();
return;

// const moment = require('moment');

let dataThor = {
  aamvaBarcodeResult: {
    aamvaVersion: 8,
    address: '69 Big Hammer Lane, Ottawa, ON, ',
    aliasFamilyName: null,
    aliasGivenName: null,
    aliasSuffixName: null,
    cardRevisionDate: null,
    dateOfBirth: {
      day: 10,
      month: 10,
      year: 1992,
    },
    dateOfExpiry: {
      day: 10,
      month: 10,
      year: 2020,
    },
    dateOfIssue: null,
    dictionary: {
      DAB: 'ODINSON',
      DAC: 'Thor',
      DAD: 'Hammer',
      DAG: '69 Big Hammer Lane',
      DAI: 'Ottawa',
      DAJ: 'ON',
      DAK: 'K1R 7Y5',
      DAQ: 'O5654 - 45349  27634',
      DAR: '7',
      DAT: 'NONE',
      DAU: '210 cm',
      DAW: '140 kg',
      DAY: 'blue',
      DAZ: 'blue',
      DBA: '20201010',
      DBB: '19921010',
      DBC: 'M',
      DCE: '5',
      DCT: 'Thor Hammer',
      SOD: 'INSON',
      header: '',
      unified: '',
    },
    documentDiscriminatorNumber: null,
    documentNumber: 'O5654 - 45349  27634',
    documentType: 'drivingLicense',
    driverNamePrefix: null,
    driverNameSuffix: null,
    endorsementsCode: 'NONE',
    eyeColor: 'blue',
    firstName: 'Thor Hammer',
    firstNameTruncation: null,
    fullName: 'Thor Hammer ODINSON',
    hairColor: null,
    heightCm: 210,
    heightInch: 83,
    iin: '990876',
    issuingCountry: null,
    issuingCountryIso: null,
    issuingJurisdiction: '',
    issuingJurisdictionIso: '990876',
    jurisdictionVersion: 1,
    lastName: null,
    lastNameTruncation: null,
    location: {
      bottomLeft: {
        x: 1166,
        y: 936,
      },
      bottomRight: {
        x: 1185,
        y: 42,
      },
      topLeft: {
        x: 1050,
        y: 936,
      },
      topRight: {
        x: 1067,
        y: 31,
      },
    },
    middleName: 'Hammer',
    middleNameTruncation: null,
    nationality: null,
    placeOfBirth: null,
    race: null,
    restrictionsCode: null,
    sex: 'male',
    vehicleClass: '7',
    weightKg: null,
    weightLbs: null,
  },
  argentinaIdBarcodeResult: null,
  capturedResultType: 'aamvaBarcodeResult',
  capturedResultTypes: ['aamvaBarcodeResult'],
  colombiaDlBarcodeResult: null,
  colombiaIdBarcodeResult: null,
  imageInfo: null,
  mrzResult: null,
  southAfricaDlBarcodeResult: null,
  southAfricaIdBarcodeResult: null,
  usUniformedServicesBarcodeResult: null,
  vizResult: null,
};

let result = {
  aamvaBarcodeResult: {
    aamvaVersion: 9,
    address: '389 BOXWOOD ST, KINGSTON, ON, ',
    aliasFamilyName: null,
    aliasGivenName: null,
    aliasSuffixName: null,
    cardRevisionDate: null,
    dateOfBirth: {
      day: 10,
      month: 8,
      year: 1993,
    },
    dateOfExpiry: {
      day: 10,
      month: 8,
      year: 2026,
    },
    dateOfIssue: {
      day: 10,
      month: 8,
      year: 2021,
    },
    dictionary: {
      DAC: 'TYLER',
      DAD: 'ROBERT',
      DAG: '389 BOXWOOD ST',
      DAI: 'KINGSTON',
      DAJ: 'ON',
      DAK: 'K7M9C3',
      DAQ: 'F73377527930810',
      DAU: '183 cm',
      DAY: 'UNK',
      DBA: '20260810',
      DBB: '19930810',
      DBC: '1',
      DBD: '20210810',
      DCA: 'G',
      DCB: '',
      DCD: '',
      DCF: 'HB2267126',
      DCG: 'CAN',
      DCK: '*0860121*',
      DCS: 'FRENCH',
      DDE: 'N',
      DDF: 'N',
      DDG: 'N',
      ZOA: 'FRENCH,TYLER,ROBERT',
      ZOB: 'Y',
      ZOC: '',
      ZOD: '',
      ZOE: '',
      ZOZ: 'F7337-75279-30810',
      header: '',
      unified: '',
    },
    documentDiscriminatorNumber: 'HB2267126',
    documentNumber: 'F73377527930810',
    documentType: 'drivingLicense',
    driverNamePrefix: null,
    driverNameSuffix: null,
    endorsementsCode: '',
    eyeColor: 'unknown',
    firstName: 'TYLER ROBERT',
    firstNameTruncation: 'N',
    fullName: 'TYLER ROBERT FRENCH',
    hairColor: null,
    heightCm: 183,
    heightInch: 72,
    iin: '636012',
    issuingCountry: 'Canada',
    issuingCountryIso: 'CAN',
    issuingJurisdiction: 'Ontario',
    issuingJurisdictionIso: 'ON',
    jurisdictionVersion: 0,
    lastName: 'FRENCH',
    lastNameTruncation: 'N',
    location: {
      bottomLeft: {
        x: 1064,
        y: 614,
      },
      bottomRight: {
        x: 1096,
        y: 34,
      },
      topLeft: {
        x: 947,
        y: 607,
      },
      topRight: {
        x: 979,
        y: 27,
      },
    },
    middleName: 'ROBERT',
    middleNameTruncation: 'N',
    nationality: null,
    placeOfBirth: null,
    race: null,
    restrictionsCode: '',
    sex: 'male',
    vehicleClass: 'G',
    weightKg: null,
    weightLbs: null,
  },
  argentinaIdBarcodeResult: null,
  capturedResultType: 'aamvaBarcodeResult',
  capturedResultTypes: ['aamvaBarcodeResult'],
  colombiaDlBarcodeResult: null,
  colombiaIdBarcodeResult: null,
  imageInfo: null,
  mrzResult: null,
  southAfricaDlBarcodeResult: null,
  southAfricaIdBarcodeResult: null,
  usUniformedServicesBarcodeResult: null,
  vizResult: null,
};
const descriptionForCapturedId = () => {
  let dictionary = result?.aamvaBarcodeResult?.dictionary;
  let dateOfBirth = result?.aamvaBarcodeResult?.dateOfBirth;
  let dateOfExpiry = result?.aamvaBarcodeResult?.dateOfExpiry;

  let db =
    `${dateOfBirth?.month}/${dateOfBirth?.day}/${dateOfBirth?.year}`
      ?.replace(/[, ]+/g, ' ')
      ?.trim() || '';
  db = db.split('/');

  let dob = moment();

  dob.year(db[2]);
  dob.month(db[0]);
  dob.day(db[1]);
  //dob = dateFormat(dob);

  let data = {
    First_Name: dictionary?.DAC?.replace(/[, ]+/g, ' ')?.trim() || '',
    Middle_Name: dictionary?.DAD?.replace(/[, ]+/g, ' ')?.trim() || '',
    Last_Name:
      dictionary?.DAB?.replace(/[, ]+/g, ' ')?.trim() ||
      result?.aamvaBarcodeResult?.lastName?.replace(/[, ]+/g, ' ')?.trim() ||
      '',
    gender:
      result?.aamvaBarcodeResult?.sex?.replace(/[, ]+/g, ' ')?.trim() || '',
    Document_Number:
      dictionary?.DAQ?.replace(/[, ]+/g, ' ')?.trim() ||
      result?.aamvaBarcodeResult?.documentNumber ||
      '',
    Date_of_Birth: dob,
    Address: result?.aamvaBarcodeResult?.address || '',

    street: dictionary?.DAG || '',
    city: dictionary?.DAI?.replace(/[, ]+/g, ' ')?.trim() || '',
    province: dictionary?.DAJ?.replace(/[, ]+/g, ' ')?.trim() || '',

    DocumentNumber:
      result?.aamvaBarcodeResult?.documentNumber
        ?.replace(/[, ]+/g, ' ')
        ?.trim() || '',
    Document_Type: result?.aamvaBarcodeResult?.documentType
      ?.replace(/[, ]+/g, ' ')
      ?.trim(),
    Date_of_Expiry:
      `${dateOfExpiry?.month}/${dateOfExpiry?.day}/${dateOfExpiry?.year}`
        ?.replace(/[, ]+/g, ' ')
        ?.trim() || '',
  };

  if (!data?.First_Name || !data?.Middle_Name || !data?.Last_Name) {
    let fullName = result?.aamvaBarcodeResult?.fullName
      ?.replace(/[, ]+/g, ' ')
      ?.trim();

    fullName = fullName?.split(' ') || [];

    if (!data?.First_Name) {
      data.First_Name = fullName && fullName[0]?.replace(/[, ]+/g, ' ')?.trim();
    }
    if (!data?.Middle_Name) {
      fullName.length > 2
        ? (data.Middle_Name = fullName[1]?.replace(/[, ]+/g, ' ')?.trim())
        : null;
    }

    if (!data?.Last_Name) {
      data.Last_Name = fullName[fullName.length - 1]
        ?.replace(/[, ]+/g, ' ')
        ?.trim();
    }
  }
  return data;
};

let res = descriptionForCapturedId();

console.log(JSON.stringify(res, null, 8));

return;
let stateBasedTaxCriteria = [
  {
    name: 'Alberta',
    tax: 0.05,
  },
  {
    name: 'British Columbia',
    tax: 0.05,
  },
  {
    name: 'Manitoba',
    tax: 0.05,
  },
  {
    name: 'New Brunswick',
    tax: 0.15,
  },
  {
    name: 'Newfoundland and Labrador',
    tax: 0.15,
  },
  {
    name: 'Northwest Territories',
    tax: 0.05,
  },
  {
    name: 'Nova Scotia',
    tax: 0.15,
  },
  {
    name: 'Nunavut',
    tax: 0.05,
  },
  {
    name: 'Ontario',
    tax: 0.13,
  },
  {
    name: 'Prince Edward Island',
    tax: 0.15,
  },
  {
    name: 'Quebec',
    tax: 0.15,
  },
  {
    name: 'Saskatchewan',
    tax: 0.05,
  },
  {
    name: 'Yukon',
    tax: 0.05,
  },
];

const getTermValues = (year) => {
  let termCriteria = [
    {
      from: 2021,
      to: new Date().getFullYear(),
      min: 12,
      max: 96,
      default: 96,
    },
    {
      from: 2018,
      to: 2020,
      min: 12,
      max: 84,
      default: 84,
    },

    {
      from: 2016,
      to: 2017,
      min: 12,
      max: 72,
      default: 72,
    },
    {
      from: 2015,

      min: 12,
      max: 60,
      default: 60,
    },
    {
      from: 2014,

      min: 12,
      max: 48,
      default: 48,
    },
    {
      from: 2013,

      min: 12,
      max: 36,
      default: 36,
    },
    {
      from: 1980,
      to: 2012,
      min: 12,
      max: 24,
      default: 24,
    },
  ];

  let selectedTermCriteria = {};

  for (const item of termCriteria) {
    if (year >= item?.from) {
      if (item?.to && year <= item?.to) {
        selectedTermCriteria = item;
        return selectedTermCriteria;
      } else {
        selectedTermCriteria = item;
        return selectedTermCriteria;
      }
    }
  }
};

let value = getTermValues(2025);
console.log('');
console.log('');
console.log('');
console.log(JSON.stringify(value, null, 8));

return;
let response = [
  {
    data: {
      code: 200,
      message: 'OK',
      result: {
        OwnerShipCopyImage_1:
          'https://venddeappbucket.s3.amazonaws.com/3F0CF6CA92CF41959DD9C4C8741A46CA.jpg',
      },
      listResult: null,
      isSuccess: false,
    },
  },
  {
    data: {
      code: 200,
      message: 'OK',
      result: {
        InsurenceProof_1:
          'https://venddeappbucket.s3.amazonaws.com/8C291E4803C04D79BC27F99656FF82D3.jpg',
      },
      listResult: null,
      isSuccess: true,
    },
  },
];

for (const item of response) {
  if (item?.data?.isSuccess) {
  } else {
    return;
  }
}

// let feesList = [
//   {
//     id: 139,
//     protectionPlanType: 3,
//     sku: 'VNDE-CF',
//     name: 'CARFAX VERIFIED',
//     price: 59,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
//   {
//     id: 140,
//     protectionPlanType: 3,
//     sku: 'VNDE-RECON',
//     name: 'VEHICLE RECONDITIONING',
//     price: 199,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
//   {
//     id: 141,
//     protectionPlanType: 3,
//     sku: 'VNDE-FUEL',
//     name: 'FUEL EXPENSE',
//     price: 59,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
//   {
//     id: 142,
//     protectionPlanType: 3,
//     sku: 'VNDE-OMVIC',
//     name: 'OMVIC FEE',
//     price: 10,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
//   {
//     id: 143,
//     protectionPlanType: 3,
//     sku: 'VNDE-ADMIN',
//     name: 'ADMINISTRATION FEE',
//     price: 499,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
//   {
//     id: 145,
//     protectionPlanType: 3,
//     sku: 'VNDE-PPSA',
//     name: 'PPSA',
//     price: 21,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
//   {
//     id: 146,
//     protectionPlanType: 3,
//     sku: 'VNDE-DELIVERY',
//     name: 'VEHICLE DELIVERY FEE',
//     price: 30,
//     description: null,
//     mediaLink: null,
//     imageUrl: null,
//     bodyTypePickListId: 5,
//     bodyTypePickListDetailIds: [10],
//     productIds: null,
//     isPlanSelected: false,
//     isBundleProductSelected: false,
//     scheduledPayment: null,
//     coverageDistanceStr: null,
//     coverageDurationStr: null,
//     milageRangeStr: null,
//     discountPercentStr: null,
//     taxRateStr: null,
//     paymentType: null,
//     isAlwaysIncluded: true,
//     products: null,
//   },
// ];

// let financeFeeTotal = 0;
// let financeFeeTax = 0;
// let provinceBasedTax = 13;
// let cashFeeTotal = 0;
// let cashFeeTax = 0;
// let ppsaFee = 0;

// feesList.forEach((item, index) => {
//   if (item.sku === 'VNDE-PPSA') {
//     ppsaFee += item.price;
//     return;
//   }
//   if (item.sku === 'VNDE-PPSA' || item.sku === 'VNDE-RECON') {
//     financeFeeTax += item.price;
//     return;
//   }
//   if (item.sku != 'VNDE-PPSA' && item.sku != 'VNDE-ADMIN') {
//     cashFeeTotal += item.price;
//     return;
//   }
// });

// financeFeeTax = parseFloat(
//   ((financeFeeTax * provinceBasedTax) / 100).toFixed(2)
// );

// cashFeeTax = parseFloat(((cashFeeTax * provinceBasedTax) / 100).toFixed(2));

// let allFees = {
//   financeFeeTax: financeFeeTax,
//   cashFeeTax: cashFeeTax,
//   ppsaFee: ppsaFee,
// };

// return;

// let addVehicleRoute = {
//   index: 0,
//   routes: [
//     {
//       key: 'AddVehicleStep1Specs-Hu3xz2KqgfoKymxIouLb6',
//       name: 'AddVehicleStep1Specs',
//       params: {},
//     },
//     {
//       key: 'AddVehicleStep2Features-XIq1kNNnkC8l0wgORqHZk',
//       name: 'AddVehicleStep2Features',
//       params: {},
//     },
//     {
//       key: 'AddVehicleStep3TiresDeclaration-IMgg4ZravPWbwWje1eDky',
//       name: 'AddVehicleStep3TiresDeclaration',
//       params: {},
//     },
//     {
//       key: 'AddVehicleStep4UploadImages-TjEHF7wuJ5XpVzbjDbo0J',
//       name: 'AddVehicleStep4UploadImages',
//       params: {},
//     },
//     {
//       key: 'AddVehicleStep5DamageDeclaration-jk89_FiuHiZ_F3nS3caXw',
//       name: 'AddVehicleStep5DamageDeclaration',
//     },
//     {
//       key: 'AddVehicleStep6History-zJnUDFc1ZmHaaDAXZY5zs',
//       name: 'AddVehicleStep6History',
//       params: {},
//     },
//     {
//       key: 'AddVehicleStep7Documents-k78Bm7OxvoR5jw6Pq_pfQ',
//       name: 'AddVehicleStep7Documents',
//       params: {},
//     },
//   ],
// };

// function addPreviousScreen(previousScreen) {
//   //it is only for continue adding vehicle (backStep)

//   let route = addVehicleRoute;

//   if (
//     route.routes.length === 1 ||
//     route.routes[route.routes.length - 2].name !== previousScreen
//   ) {
//     route = route.routes.splice(
//       route.routes.length - 2,
//       0,
//       route.routes[route.routes.length - 2]
//     );
//   }
// }

// addPreviousScreen('AddVehicleStep6History');

// //Cosmetic Repair Logic

// let list = [
//   {
//     id: 888,
//     garageId: 3165,
//     damageDeclarationTypeId: 13,
//     description: '',
//     imageUrl:
//       'https://venddeappbucket.s3.amazonaws.com/880A8440CBE7425CB364620280635E80.jpeg',
//     garageSideId: '2',
//     x_Coordinates: 50,
//     y_Coordinates: 49.51,
//     estimatedAmount: 0,
//     isPaid: null,
//     tobeFixed: false,
//     garage: null,
//     damageDeclarationTypes: {
//       id: 13,
//       name: 'Glass Chip (s)',
//       abbreviation: 'GCS',
//       defaultCost: 250,
//       garageDamageDeclaration: null,
//     },
//     name: 'Glass Chip (s)',
//     abbreviation: 'GCS',
//     isDeleted: false,
//     createdBy: 26,
//     updatedBy: null,
//     createdDate: '2022-02-17T08:38:17.5264131',
//     updatedDate: null,
//   },
//   {
//     id: 889,
//     garageId: 3165,
//     damageDeclarationTypeId: 9,
//     description: 'dent on left side',
//     imageUrl:
//       'https://venddeappbucket.s3.amazonaws.com/FFB18882C700431BA0A81BC456BAC341.jpeg',
//     garageSideId: '4',
//     x_Coordinates: 70.63,
//     y_Coordinates: 38.57,
//     estimatedAmount: 0,
//     isPaid: null,
//     tobeFixed: false,
//     garage: null,
//     damageDeclarationTypes: {
//       id: 9,
//       name: 'Dent (s)',
//       abbreviation: 'DS',
//       defaultCost: 100,
//       garageDamageDeclaration: null,
//     },
//     name: 'Dent (s)',
//     abbreviation: 'DS',
//     isDeleted: false,
//     createdBy: 26,
//     updatedBy: null,
//     createdDate: '2022-02-17T08:38:40.168422',
//     updatedDate: null,
//   },
//   {
//     id: 893,
//     garageId: 3165,
//     damageDeclarationTypeId: 2,
//     description: 'scratch on glass',
//     imageUrl:
//       'https://venddeappbucket.s3.amazonaws.com/91F19E9E6F884E76B7BD03F1F73FCF9E.jpeg',
//     garageSideId: '1',
//     x_Coordinates: 56.8,
//     y_Coordinates: 7.69,
//     estimatedAmount: 0,
//     isPaid: null,
//     tobeFixed: false,
//     garage: null,
//     damageDeclarationTypes: {
//       id: 2,
//       name: 'Heavy Scratch',
//       abbreviation: 'HS',
//       defaultCost: 200,
//       garageDamageDeclaration: null,
//     },
//     name: 'Heavy Scratch',
//     abbreviation: 'HS',
//     isDeleted: false,
//     createdBy: 26,
//     updatedBy: null,
//     createdDate: '2022-02-17T08:39:34.170998',
//     updatedDate: null,
//   },
// ];

// let cosmeticRepaiarsPrice = list.reduce((currentTotal, item) => {
//   return item.damageDeclarationTypes.defaultCost + currentTotal;
// }, 0);

// let one = {
//   id: 887,
//   garageId: 3165,
//   damageDeclarationTypeId: 8,
//   description: 'paint issue',
//   imageUrl:
//     'https://venddeappbucket.s3.amazonaws.com/380B55651F3C4D28B8AF9E6A1F3E471B.jpeg',
//   garageSideId: '3',
//   x_Coordinates: 41.26,
//   y_Coordinates: 39.76,
//   estimatedAmount: 0,
//   isPaid: null,
//   tobeFixed: false,
//   garage: null,
//   damageDeclarationTypes: {
//     id: 8,
//     name: 'Paint Bubble (l)',
//     abbreviation: 'PBL',
//     defaultCost: 250,
//     garageDamageDeclaration: null,
//   },
//   name: 'Paint Bubble (l)',
//   abbreviation: 'PBL',
//   isDeleted: false,
//   createdBy: 26,
//   updatedBy: null,
//   createdDate: '2022-02-17T08:33:41.725457',
//   updatedDate: null,
// };
// let two = list[1];

// const changedFixedList = (damagedItem) => {
//   let foundOnIndex = -1;
//   let found = list.find((item, index) => {
//     if (item.id === damagedItem.id) {
//       foundOnIndex = index;
//     }
//     return item.id === damagedItem.id;
//   });

//   if (found) {
//     list.splice(foundOnIndex, 1);
//     cosmeticRepaiarsPrice -= damagedItem.damageDeclarationTypes.defaultCost;
//   } else {
//     cosmeticRepaiarsPrice += damagedItem.damageDeclarationTypes.defaultCost;
//     list.push(damagedItem);
//   }
// };

// changedFixedList(one);

//changedFixedList(two);

//ProtectionPlan Login

// let data = {
//   code: 200,
//   message: 'OK',
//   result: {
//     bundlesList: [
//       {
//         id: 9,
//         protectionPlanType: 2,
//         sku: 'VENDDBUND1',
//         name: 'ECONO PROTECTION',
//         cost: 2217.0,
//         price: 5717.0,
//         description: 'ECONO PROTECTION DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: [1, 3, 5],
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: true,
//       },
//       {
//         id: 10,
//         protectionPlanType: 2,
//         sku: 'VENDDBUND1',
//         name: 'ECONO PROTECTION',
//         cost: 2417.0,
//         price: 5917.0,
//         description: 'ECONO PROTECTION DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: [1, 2, 3, 5],
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: true,
//       },
//       {
//         id: 11,
//         protectionPlanType: 2,
//         sku: 'VENDDBUND2',
//         name: 'ESSENTIAL PROTECTION',
//         cost: 2467.0,
//         price: 7365.0,
//         description: 'ESSENTIAL PROTECTION DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: [2, 3, 4, 5],
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: true,
//       },
//       {
//         id: 12,
//         protectionPlanType: 2,
//         sku: 'VENDDBUND2',
//         name: 'ESSENTIAL PROTECTION',
//         cost: 3000.0,
//         price: 8500.0,
//         description: 'ESSENTIAL PROTECTION DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: [3, 4, 5, 6],
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 13,
//         protectionPlanType: 2,
//         sku: 'VENDDBUND3',
//         name: 'ENHANDED PROTECTION',
//         cost: 4048.0,
//         price: 10048.0,
//         description: 'ENHANDED PROTECTION DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: [1, 2, 3, 4, 5],
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 14,
//         protectionPlanType: 2,
//         sku: 'VENDDBUND3',
//         name: 'ENHANDED PROTECTION',
//         cost: 4500.0,
//         price: 1200.0,
//         description: 'ENHANDED PROTECTION DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: [1, 4, 5, 6],
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//     ],
//     productsList: [
//       {
//         id: 1,
//         protectionPlanType: 1,
//         sku: 'VENDDEGAP24',
//         name: 'IMMUVABLE GAP',
//         cost: 500.0,
//         price: 1500.0,
//         description: 'IMMUVABLE GAP DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [1],
//         distancePickListId: 2,
//         distancePickListDetailIds: [1],
//         durationPickListId: 3,
//         durationPickListDetailIds: [1],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [1],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [1],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 2,
//         protectionPlanType: 1,
//         sku: 'VENDDERUST',
//         name: 'RUST MODULE',
//         cost: 800.0,
//         price: 1700.0,
//         description: 'RUST MODULE DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [1],
//         distancePickListId: 2,
//         distancePickListDetailIds: [1],
//         durationPickListId: 3,
//         durationPickListDetailIds: [10],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [2],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [2],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 3,
//         protectionPlanType: 1,
//         sku: 'VENDDEW16024',
//         name: 'VENDDE WARRANTY',
//         cost: 1000.0,
//         price: 1900.0,
//         description: 'VENDDE WARRANTY DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [2],
//         distancePickListId: 2,
//         distancePickListDetailIds: [2],
//         durationPickListId: 3,
//         durationPickListDetailIds: [9],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [3],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 4,
//         protectionPlanType: 1,
//         sku: 'VENDDEW16024',
//         name: 'VENDDE WARRANTY',
//         cost: 1200.0,
//         price: 2100.0,
//         description: 'VENDDE WARRANTY DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [1],
//         distancePickListId: 2,
//         distancePickListDetailIds: [3],
//         durationPickListId: 3,
//         durationPickListDetailIds: [6],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [3],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 5,
//         protectionPlanType: 1,
//         sku: 'VENDDEGAP24',
//         name: 'IMMUVABLE GAP',
//         cost: 700.0,
//         price: 1700.0,
//         description: 'IMMUVABLE GAP DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [2],
//         distancePickListId: 2,
//         distancePickListDetailIds: [2],
//         durationPickListId: 3,
//         durationPickListDetailIds: [6],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [2],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [4],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 6,
//         protectionPlanType: 1,
//         sku: 'VENDDEGAP24',
//         name: 'IMMUVABLE GAP',
//         cost: 1000.0,
//         price: 2100.0,
//         description: 'IMMUVABLE GAP DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [2],
//         distancePickListId: 2,
//         distancePickListDetailIds: [2],
//         durationPickListId: 3,
//         durationPickListDetailIds: [8],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [7],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 7,
//         protectionPlanType: 1,
//         sku: 'VENDDERUST',
//         name: 'RUST MODULE',
//         cost: 1000.0,
//         price: 2000.0,
//         description: 'RUST MODULE DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [2],
//         distancePickListId: 2,
//         distancePickListDetailIds: [2],
//         durationPickListId: 3,
//         durationPickListDetailIds: [5],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [3],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [3],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//       {
//         id: 8,
//         protectionPlanType: 1,
//         sku: 'VENDDERUST',
//         name: 'RUST MODULE',
//         cost: 1500.0,
//         price: 2500.0,
//         description: 'RUST MODULE DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: 1,
//         milagePickListDetailIds: [2],
//         distancePickListId: 2,
//         distancePickListDetailIds: [2],
//         durationPickListId: 3,
//         durationPickListDetailIds: [9],
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: null,
//         isPlanSelected: false,
//       },
//     ],
//     feesList: [
//       {
//         id: 15,
//         protectionPlanType: 3,
//         sku: 'VENDDECRFX',
//         name: 'CARFAX REPORT',
//         cost: 49.0,
//         price: 49.0,
//         description: 'CARFAX REPORT DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: null,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [-1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: true,
//         isPlanSelected: false,
//       },
//       {
//         id: 16,
//         protectionPlanType: 3,
//         sku: 'VENDDEFUEL',
//         name: 'FULE UPON DELIVERY',
//         cost: 50.0,
//         price: 50.0,
//         description: 'FULE UPON DELIVERY DESCRIPTION',
//         mediaLink: 'https://www.youtube.com',
//         source: 'VENDDE INC',
//         imageUrl: null,
//         milagePickListId: null,
//         milagePickListDetailIds: null,
//         distancePickListId: null,
//         distancePickListDetailIds: null,
//         durationPickListId: null,
//         durationPickListDetailIds: null,
//         taxClassificationPickListId: 4,
//         taxClassificationPickListDetailIds: [4],
//         bodyTypePickListId: 5,
//         bodyTypePickListDetailIds: [10],
//         locationPickListId: 6,
//         locationPickListDetailIds: [1],
//         protectionPlanClassIds: [-1],
//         productIds: null,
//         feelds: null,
//         isActive: true,
//         isAlwaysIncluded: true,
//         isPlanSelected: false,
//       },
//     ],
//     milagePickList: [
//       {
//         id: 1,
//         pickListId: 1,
//         pickListName: 'Milage',
//         pickListDetailId: 1,
//         pickListDetailName: 'KM',
//       },
//       {
//         id: 2,
//         pickListId: 1,
//         pickListName: 'Milage',
//         pickListDetailId: 2,
//         pickListDetailName: 'MI',
//       },
//     ],
//     distancePickList: [
//       {
//         id: 4,
//         pickListId: 2,
//         pickListName: 'Distance',
//         pickListDetailId: 1,
//         pickListDetailName: '500',
//       },
//       {
//         id: 5,
//         pickListId: 2,
//         pickListName: 'Distance',
//         pickListDetailId: 2,
//         pickListDetailName: '1000',
//       },
//       {
//         id: 6,
//         pickListId: 2,
//         pickListName: 'Distance',
//         pickListDetailId: 3,
//         pickListDetailName: '1500',
//       },
//     ],
//     durationPickList: [
//       {
//         id: 7,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 1,
//         pickListDetailName: '12 MONTHS',
//       },
//       {
//         id: 8,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 2,
//         pickListDetailName: '24 MONTHS',
//       },
//       {
//         id: 9,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 3,
//         pickListDetailName: '36 MONTHS',
//       },
//       {
//         id: 10,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 4,
//         pickListDetailName: '48 MONTHS',
//       },
//       {
//         id: 11,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 5,
//         pickListDetailName: '60 MONTHS',
//       },
//       {
//         id: 12,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 6,
//         pickListDetailName: '72 MONTHS',
//       },
//       {
//         id: 13,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 7,
//         pickListDetailName: '84 MONTHS',
//       },
//       {
//         id: 14,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 8,
//         pickListDetailName: '96 MONTHS',
//       },
//       {
//         id: 15,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 9,
//         pickListDetailName: '108 MONTHS',
//       },
//       {
//         id: 16,
//         pickListId: 3,
//         pickListName: 'Duration',
//         pickListDetailId: 10,
//         pickListDetailName: '120 MONTHS',
//       },
//     ],
//     taxClassificationPickList: [
//       {
//         id: 18,
//         pickListId: 4,
//         pickListName: 'Tax Classifaction',
//         pickListDetailId: 1,
//         pickListDetailName: 'FEDERAL ',
//       },
//       {
//         id: 19,
//         pickListId: 4,
//         pickListName: 'Tax Classifaction',
//         pickListDetailId: 2,
//         pickListDetailName: 'PROVVINCIAL',
//       },
//       {
//         id: 20,
//         pickListId: 4,
//         pickListName: 'Tax Classifaction',
//         pickListDetailId: 3,
//         pickListDetailName: 'NONE',
//       },
//       {
//         id: 21,
//         pickListId: 4,
//         pickListName: 'Tax Classifaction',
//         pickListDetailId: 4,
//         pickListDetailName: 'BOTH',
//       },
//     ],
//     bodyTypePickList: [
//       {
//         id: 22,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 1,
//         pickListDetailName: 'SEDAN',
//       },
//       {
//         id: 23,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 2,
//         pickListDetailName: 'COUPE',
//       },
//       {
//         id: 24,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 3,
//         pickListDetailName: 'TRUCK',
//       },
//       {
//         id: 25,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 4,
//         pickListDetailName: 'HATCHBACK',
//       },
//       {
//         id: 26,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 5,
//         pickListDetailName: 'CROSSOVER',
//       },
//       {
//         id: 27,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 6,
//         pickListDetailName: 'EXOTICE',
//       },
//       {
//         id: 28,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 7,
//         pickListDetailName: 'VAN',
//       },
//       {
//         id: 29,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 8,
//         pickListDetailName: 'CONVERTIBLE',
//       },
//       {
//         id: 30,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 9,
//         pickListDetailName: 'SUV',
//       },
//       {
//         id: 31,
//         pickListId: 5,
//         pickListName: 'BODY STYLE AVAILABLE',
//         pickListDetailId: 10,
//         pickListDetailName: 'ANY',
//       },
//     ],
//     locationPickList: [
//       {
//         id: 32,
//         pickListId: 6,
//         pickListName: 'AVAILABLE LOCATIONS',
//         pickListDetailId: 1,
//         pickListDetailName: 'CANADA',
//       },
//       {
//         id: 33,
//         pickListId: 6,
//         pickListName: 'AVAILABLE LOCATIONS',
//         pickListDetailId: 2,
//         pickListDetailName: 'USA',
//       },
//     ],
//   },
//   listResult: null,
//   isSuccess: true,
// };

// let bundles = data.result.bundlesList;
// let product = data.result.productsList; //A la Carte
// let fee = data.result.feesList;

// let total = 0;
// let combineList = [...bundles, ...product, ...fee];

// combineList.forEach((item) => {
//   if (item?.isPlanSelected) {
//     total += item?.price;
//   }
// });

// let filterList = [];
// bundles = bundles.map((item, index) => {
//   item?.productIds.forEach((pId, index) => {
//     const arr = product.filter((filterItem, index) => {
//       return filterItem?.id === pId;
//     });
//     filterList = [...filterList, ...arr];
//   });

//   item.productsList = filterList;
//   filterList = [];
//   return item;
// });

//
