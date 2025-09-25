import React, {Component} from 'react';
import {AppState, BackHandler} from 'react-native';
import {
  Camera,
  DataCaptureContext,
  DataCaptureView,
  FrameSourceState,
} from 'scandit-react-native-datacapture-core';
import {
  IdCapture,
  IdCaptureOverlay,
  IdCaptureSettings,
  IdDocumentType,
  IdLayoutLineStyle,
  IdLayoutStyle,
} from 'scandit-react-native-datacapture-id';
import {dateFormat, newdateFormatTemp, SCANDIT_KEY} from '../../../Constants';
import {catchError, getProvinceFromAbbreviation} from '../../../Utilities';
import {requestCameraPermissionsIfNeeded} from '../../../Utilities/camera-permission-handler';

export class IDScan extends Component {
  constructor(props) {
    super(props);

    // Create data capture context using your license key.
    this.dataCaptureContext = DataCaptureContext.forLicenseKey(SCANDIT_KEY);
    this.viewRef = React.createRef();
    this.appStateListener = null;
  }

  componentDidMount() {
    this.appStateListener = AppState.addEventListener(
      'change',
      this.handleAppStateChange
    );
    // AppState.addEventListener('change', this.handleAppStateChange);
    this.setupCapture();
    setTimeout(() => {
      this.startCapture();
    }, 1);

    if (__DEV__) {
      let dummyValue = {
        First_Name: 'Thor',
        Middle_Name: 'Hammer',
        Last_Name: 'ODINSON',
        gender: 'male',
        Document_Number: 'O5654 - 45349 27634',
        Date_of_Birth: '10/10/1992',
        Date_of_Birth_Show: '10/10/1992',
        Address: '69 Big Hammer Lane, Ottawa, ON, ',
        street: '69 Big Hammer Lane',
        city: 'Ottawa',
        province: 'Ontario',
        DocumentNumber: 'O5654 - 45349 27634',
        Document_Type: 'drivingLicense',
        Date_of_Expiry: '10/10/2020',
      };

      this.props.capturedValue(dummyValue);
    }
  }

  componentWillUnmount() {
    this.appStateListener?.remove();
    this.stopCapture();
    // AppState.removeEventListener('change', this.handleAppStateChange);
    this.dataCaptureContext.dispose();
  }

  handleAppStateChange = async (nextAppState) => {
    if (nextAppState.match(/inactive|background/)) {
      this.stopCapture();
    } else {
      this.startCapture();
    }
  };

  startCapture() {
    this.startCamera();
    this.idCapture.isEnabled = true;
  }

  stopCapture() {
    this.idCapture.isEnabled = false;
    this.stopCamera();
  }

  stopCamera() {
    if (this.camera) {
      this.camera.switchToDesiredState(FrameSourceState.Off);
    }
  }

  startCamera() {
    if (!this.camera) {
      // Use the world-facing (back) camera and set it as the frame source of the context. The camera is off by
      // default and must be turned on to start streaming frames to the data capture context for recognition.
      this.camera = Camera.default;
      this.dataCaptureContext.setFrameSource(this.camera);
    }

    // Switch camera on to start streaming frames and enable the id capture mode.
    // The camera is started asynchronously and will take some time to completely turn on.
    requestCameraPermissionsIfNeeded()
      .then((res) => this.camera.switchToDesiredState(FrameSourceState.On))
      .catch(() => BackHandler.exitApp());
  }

  setupCapture() {
    // The Id capturing process is configured through id capture settings
    // and are then applied to the id capture instance that manages id recognition.
    const settings = new IdCaptureSettings();

    // We are interested in the front side of national Id Cards and passports using MRZ.
    settings.supportedDocuments = [
      IdDocumentType.AAMVABarcode,
      IdDocumentType.USUSIdBarcode,
    ];

    // Create new Id capture mode with the settings from above.
    this.idCapture = IdCapture.forContext(this.dataCaptureContext, settings);

    // Register a listener to get informed whenever a new id got recognized.
    this.idCaptureListener = {
      didCaptureId: (_, session) => {
        if (session.newlyCapturedId === null) {
          return;
        }

        let deleteIt = {
          _newlyCapturedId: {
            json: {
              aamvaBarcodeResult: {
                aamvaVersion: 3,
                aliasFamilyName: null,
                aliasGivenName: null,
                aliasSuffixName: null,
                cardRevisionDate: null,
                dictionary: {
                  DAG: '389 BOXWOOD ST',
                  DAI: 'KINGSTON',
                  DAJ: 'ON',
                  DAK: 'K7M 9C3    ',
                  DAQ: 'F7337-75279-30810',
                  DAU: '183 cm',
                  DAY: 'NONE',
                  DBA: '20210810',
                  DBB: '19930810',
                  DBC: '1',
                  DBD: '20170503',
                  DCA: 'G   ',
                  DCB: 'NONE      ',
                  DCD: 'NONE ',
                  DCF: 'DT8625892',
                  DCG: 'CAN',
                  DCH: 'NONE',
                  DCK: '*3511630*',
                  DCS: 'FRENCH',
                  DCT: 'TYLER,ROBERT',
                  header: '',
                  unified: '',
                },
                documentDiscriminatorNumber: 'DT8625892',
                driverNamePrefix: null,
                driverNameSuffix: null,
                endorsementsCode: 'NONE',
                eyeColor: null,
                firstNameTruncation: null,
                hairColor: null,
                heightCm: 183,
                heightInch: 72,
                iin: '636012',
                issuingJurisdiction: 'Ontario',
                issuingJurisdictionIso: 'ON',
                jurisdictionVersion: 0,
                lastNameTruncation: null,
                middleName: null,
                middleNameTruncation: null,
                placeOfBirth: null,
                race: null,
                restrictionsCode: 'NONE',
                vehicleClass: 'G',
                weightKg: null,
                weightLbs: null,
              },
              address: '389 BOXWOOD ST,, KINGSTON, Ontario, ',
              argentinaIdBarcodeResult: null,
              capturedResultType: 'aamvaBarcodeResult',
              colombiaIdBarcodeResult: null,
              dateOfBirth: {
                day: 10,
                month: 8,
                year: 1993,
              },
              dateOfExpiry: {
                day: 10,
                month: 8,
                year: 2021,
              },
              dateOfIssue: {
                day: 3,
                month: 5,
                year: 2017,
              },
              documentNumber: 'F7337-75279-30810',
              documentType: 'drivingLicense',
              firstName: null,
              fullName: 'TYLER ROBERT FRENCH',
              imageInfo: null,
              issuingCountry: 'Canada',
              issuingCountryIso: 'CAN',
              lastName: 'FRENCH,',
              mrzResult: null,
              nationality: null,
              sex: 'male',
              southAfricaDlBarcodeResult: null,
              southAfricaIdBarcodeResult: null,
              usUniformedServicesBarcodeResult: null,
              vizResult: null,
            },
          },
          _frameSequenceId: 3,
          _error: null,
        };

        let needed_Data = {
          firstName: '',
          middleName: '',
          lastName: '',
          licenseNumber: '',
          gender: '',
        };

        let capturedFormat = {
          aamvaBarcodeResult: {
            aamvaVersion: 8,
            aliasFamilyName: null,
            aliasGivenName: null,
            aliasSuffixName: null,
            cardRevisionDate: null,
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
            driverNamePrefix: null,
            driverNameSuffix: null,
            endorsementsCode: 'NONE',
            eyeColor: 'blue',
            firstNameTruncation: null,
            hairColor: null,
            heightCm: 210,
            heightInch: 83,
            iin: '990876',
            issuingJurisdiction: '',
            issuingJurisdictionIso: '990876',
            jurisdictionVersion: 1,
            lastNameTruncation: null,
            middleName: 'Hammer',
            middleNameTruncation: null,
            placeOfBirth: null,
            race: null,
            restrictionsCode: null,
            vehicleClass: '7',
            weightKg: null,
            weightLbs: null,
          },
          address: '69 Big Hammer Lane, Ottawa, Ontario, ',
          argentinaIdBarcodeResult: null,
          capturedResultType: 'aamvaBarcodeResult',
          colombiaIdBarcodeResult: null,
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
          documentNumber: 'O5654 - 45349  27634',
          documentType: 'drivingLicense',
          firstName: 'Thor Hammer',
          fullName: 'Thor Hammer ODINSON',
          imageInfo: null,
          issuingCountry: null,
          issuingCountryIso: null,
          lastName: null,
          mrzResult: null,
          nationality: null,
          sex: 'male',
          southAfricaDlBarcodeResult: null,
          southAfricaIdBarcodeResult: null,
          usUniformedServicesBarcodeResult: null,
          vizResult: null,
        };

        // The `alert` call blocks execution until it's dismissed by the user. As no further frames would be processed
        // until the alert dialog is dismissed, we're showing the alert through a timeout and disabling the Id
        // capture mode until the dialog is dismissed, as you should not block the IdCaptureListener callbacks for
        // longer periods of time. See the documentation to learn more about this.
        this.idCapture.isEnabled = false;

        let result;

        if (session.newlyCapturedId.aamvaBarcodeResult !== null) {
          result = this.descriptionForCapturedId(
            session?.newlyCapturedId?.json
          );
        }

        this.props.capturedValue(result);
      },
      didFailWithError: (_, error, session) => {
        catchError(error.message);
      },
    };

    this.idCapture.addListener(this.idCaptureListener);

    // Add a Id capture overlay to the data capture view to render the location of captured ids on top of
    // the video preview. This is optional, but recommended for better visual feedback.
    this.overlay = IdCaptureOverlay.withIdCaptureForView(
      this.idCapture,
      this.viewRef.current
    );

    this.overlay.idLayoutStyle = IdLayoutStyle.Rounded;

    this.overlay.idLayoutLineStyle = IdLayoutLineStyle.Light;
  }

  descriptionForCapturedId(result) {
    let dictionary = result?.aamvaBarcodeResult?.dictionary;
    let dateOfBirth = result?.aamvaBarcodeResult?.dateOfBirth;
    let dateOfExpiry = result?.aamvaBarcodeResult?.dateOfExpiry;

    let db =
      `${dateOfBirth?.month}/${dateOfBirth?.day}/${dateOfBirth?.year}`
        ?.replace(/[, ]+/g, ' ')
        ?.trim() || '';
    db = db.split('/');
    let dob;
    let dobShow;

    let newDateSetting = new Date(
      parseInt(dateOfBirth?.year),
      parseInt(dateOfBirth?.month - 1),
      parseInt(dateOfBirth?.day)
    );

    let newDate = new Date(
      parseInt(dateOfBirth?.year),
      parseInt(dateOfBirth?.month - 1),
      parseInt(dateOfBirth?.day)
    );

    dobShow = dateFormat(newDate);

    dob = newdateFormatTemp(newDateSetting);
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
      Date_of_Birth_Show: dobShow,
      Address: result?.aamvaBarcodeResult?.address || '',

      street: dictionary?.DAG || '',
      city: dictionary?.DAI?.replace(/[, ]+/g, ' ')?.trim() || '',
      province: getProvinceFromAbbreviation(dictionary?.DAJ),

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
        data.First_Name =
          fullName && fullName[0]?.replace(/[, ]+/g, ' ')?.trim();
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
  }

  // descriptionForCapturedId(result) {
  //   let dictionary = result?.aamvaBarcodeResult?.dictionary;
  //   let dateOfBirth = result?.dateOfBirth;
  //   let dateOfExpiry = result?.dateOfExpiry;

  //   let db =
  //     `${dateOfBirth?.month}/${dateOfBirth?.day}/${dateOfBirth?.year}`
  //       ?.replace(/[, ]+/g, ' ')
  //       ?.trim() || '';
  //   db = db.split('/');

  //   let dob = moment();

  //   dob.year(db[2]);
  //   dob.month(db[0]);
  //   dob.day(db[1]);
  //   //dob = dateFormat(dob);

  //   let fullName = result?.fullName?.split(' ');

  //   let data = {
  //     First_Name: dictionary?.DAC?.replace(/[, ]+/g, ' ')?.trim() || '',
  //     Middle_Name: dictionary?.DAD?.replace(/[, ]+/g, ' ')?.trim() || '',
  //     Last_Name:
  //       dictionary?.DAB?.replace(/[, ]+/g, ' ')?.trim() ||
  //       result?.lastName?.replace(/[, ]+/g, ' ')?.trim() ||
  //       '',
  //     gender: result?.sex?.replace(/[, ]+/g, ' ')?.trim() || '',
  //     Document_Number:
  //       dictionary?.DAQ?.replace(/[, ]+/g, ' ')?.trim() ||
  //       result?.documentNumber ||
  //       '',
  //     Date_of_Birth: dob,
  //     Address: result?.address || '',

  //     street: dictionary?.DAG || '',
  //     city: dictionary?.DAI?.replace(/[, ]+/g, ' ')?.trim() || '',
  //     province: dictionary?.DAJ?.replace(/[, ]+/g, ' ')?.trim() || '',

  //     DocumentNumber:
  //       result?.documentNumber?.replace(/[, ]+/g, ' ')?.trim() || '',
  //     Document_Type: result?.documentType?.replace(/[, ]+/g, ' ')?.trim(),
  //     Date_of_Expiry:
  //       `${dateOfExpiry?.month}/${dateOfExpiry?.day}/${dateOfExpiry?.year}`
  //         ?.replace(/[, ]+/g, ' ')
  //         ?.trim() || '',
  //   };

  //   if (!data?.First_Name || !data?.Middle_Name || !data?.Last_Name) {
  //     let fullName = result?.fullName?.replace(/[, ]+/g, ' ')?.trim();

  //     fullName = fullName?.split(' ');

  //     if (!data?.First_Name) {
  //       data.First_Name = fullName[0]?.replace(/[, ]+/g, ' ')?.trim();
  //     }
  //     if (!data?.Middle_Name) {
  //       fullName.length > 2
  //         ? (data.Middle_Name = fullName[1]?.replace(/[, ]+/g, ' ')?.trim())
  //         : null;
  //     }

  //     if (!data?.Last_Name) {
  //       data.Last_Name = fullName[fullName.length - 1]
  //         ?.replace(/[, ]+/g, ' ')
  //         ?.trim();
  //     }
  //   }
  //   return data;
  // }

  render() {
    return (
      <DataCaptureView
        style={{flex: 1}}
        context={this.dataCaptureContext}
        ref={this.viewRef}
      />
    );
  }
}
