import React, {Component} from 'react';
import {AppState} from 'react-native';
import {
  BarcodeCapture,
  BarcodeCaptureOverlay,
  BarcodeCaptureSettings,
  Symbology,
  SymbologyDescription,
} from 'scandit-react-native-datacapture-barcode';
import {
  Camera,
  CameraSettings,
  DataCaptureContext,
  DataCaptureView,
  FrameSourceState,
  MarginsWithUnit,
  MeasureUnit,
  NumberWithUnit,
  RectangularViewfinder,
  RectangularViewfinderLineStyle,
  RectangularViewfinderStyle,
  VideoResolution,
} from 'scandit-react-native-datacapture-core';
import {SCANDIT_KEY} from '../../../Constants';
import {requestCameraPermissionsIfNeeded} from '../../../Utilities/camera-permission-handler';

export class Simple extends Component {
  constructor(props) {
    super(props);

    // Create data capture context using your license key.
    this.dataCaptureContext = DataCaptureContext.forLicenseKey(SCANDIT_KEY);
    this.viewRef = React.createRef();
    this.state = {
      isEnabled: false,
      isIDScanner: this.props.type !== 'VinScanner',
    };
    this.appStateListener = null;
  }

  componentDidMount() {
    this.appStateListener = AppState.addEventListener(
      'change',
      this.handleAppStateChange
    );
    this.setupScanning();
    setTimeout(() => {
      this.startCapture();
    }, 1);
  }

  componentWillUnmount() {
    this.appStateListener?.remove();
    this.stopCapture();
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
    if (!this.state.isEnabled) {
      this.startCamera();
    }

    this.barcodeCaptureMode.isEnabled = true;
  }

  stopCapture() {
    this.barcodeCaptureMode.isEnabled = false;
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

      const cameraSettings = new CameraSettings();
      cameraSettings.preferredResolution = VideoResolution.FullHD;
      this.camera.applySettings(cameraSettings);
    }

    // Switch camera on to start streaming frames and enable the barcode capture mode.
    // The camera is started asynchronously and will take some time to completely turn on.
    requestCameraPermissionsIfNeeded()
      .then(() => this.camera.switchToDesiredState(FrameSourceState.On))
      .catch((err) => {
        this.setState({isEnabled: true});
      });
  }

  setupScanning() {
    let dataCaptureView = this.viewRef.current;
    dataCaptureView.scanAreaMargins = new MarginsWithUnit(
      new NumberWithUnit(0.05, MeasureUnit.fraction), //left
      new NumberWithUnit(0.05, MeasureUnit.fraction), //right
      new NumberWithUnit(0.4, MeasureUnit.fraction), //top
      new NumberWithUnit(0.5, MeasureUnit.fraction) //bottom
    );

    // The barcode capturing process is configured through barcode capture settings
    // and are then applied to the barcode capture instance that manages barcode recognition.
    const settings = new BarcodeCaptureSettings();

    // The settings instance initially has all types of barcodes (symbologies) disabled. For the purpose of this
    // sample we enable a very generous set of symbologies. In your own app ensure that you only enable the
    // symbologies that your app requires as every additional enabled symbology has an impact on processing times.
    settings.enableSymbologies([
      Symbology.PDF417,
      Symbology.Code128,
      Symbology.Code39,
      Symbology.EAN13UPCA,
      Symbology.InterleavedTwoOfFive,
      Symbology.QR,
    ]);

    // Some linear/1d barcode symbologies allow you to encode variable-length data. By default, the Scandit
    // Data Capture SDK only scans barcodes in a certain length range. If your application requires scanning of one
    // of these symbologies, and the length is falling outside the default range, you may need to adjust the "active
    // symbol counts" for this symbology. This is shown in the following few lines of code for one of the
    // variable-length symbologies.
    const symbologySettings = settings.settingsForSymbology(Symbology.Code39);
    symbologySettings.activeSymbolCounts = [
      // 17, 18
      7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    ];

    // Create new barcode capture mode with the settings from above.
    this.barcodeCaptureMode = BarcodeCapture.forContext(
      this.dataCaptureContext,
      settings
    );

    // Register a listener to get informed whenever a new barcode got recognized.
    this.barcodeCaptureListener = {
      didScan: (_, session) => {
        const barcode = session.newlyRecognizedBarcodes[0];

        const symbology = new SymbologyDescription(barcode.symbology);

        // The `alert` call blocks execution until it's dismissed by the user. As no further frames would be processed
        // until the alert dialog is dismissed, we're showing the alert through a timeout and disabling the barcode
        // capture mode until the dialog is dismissed, as you should not block the BarcodeCaptureListener callbacks for
        // longer periods of time. See the documentation to learn more about this.

        this.barcodeCaptureMode.isEnabled = false;

        setTimeout(() => {
          this.barcodeCaptureMode.isEnabled = true;
        }, 1100);

        // this.barcodeCaptureMode.isEnabled = false;

        this.props.capturedValue(barcode.data);
      },
    };

    this.barcodeCaptureMode.addListener(this.barcodeCaptureListener);

    // Add a barcode capture overlay to the data capture view to render the location of captured barcodes on top of
    // the video preview. This is optional, but recommended for better visual feedback.
    this.overlay = BarcodeCaptureOverlay.withBarcodeCaptureForView(
      this.barcodeCaptureMode,
      this.viewRef.current
    );

    this.overlay.shouldShowScanAreaGuides = true;
    this.overlay.viewfinder = new RectangularViewfinder(
      RectangularViewfinderStyle.Legacy,

      RectangularViewfinderLineStyle.Bold
    );
    this.overlay = this.overlay;
  }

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
