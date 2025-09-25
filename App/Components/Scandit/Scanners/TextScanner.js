import React, {Component} from 'react';
import {AppState, BackHandler} from 'react-native';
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
  VideoResolution,
} from 'scandit-react-native-datacapture-core';
import {
  TextCapture,
  TextCaptureOverlay,
  TextCaptureSettings,
} from 'scandit-react-native-datacapture-text';
import {SCANDIT_KEY} from '../../../Constants';
import {requestCameraPermissionsIfNeeded} from '../../../Utilities/camera-permission-handler';

export class TextScanner extends Component {
  constructor(props) {
    super(props);
    // Set up the context
    this.dataCaptureContext = DataCaptureContext.forLicenseKey(SCANDIT_KEY);
    this.viewRef = React.createRef();
  }

  componentDidMount() {
    AppState.addEventListener('change', this.handleAppStateChange);
    this.setupScanning();
    this.startCapture();
  }

  componentWillUnmount() {
    AppState.removeEventListener('change', this.handleAppStateChange);
    this.dataCaptureContext.dispose();
  }

  // Stop scanning and Camera when the app is inactive
  handleAppStateChange = async (nextAppState) => {
    if (nextAppState.match(/inactive|background/)) {
      this.stopCapture();
    } else {
      this.startCapture();
    }
  };

  startCapture() {
    this.startCamera();
    this.textCaptureMode.isEnabled = true;
  }

  stopCapture() {
    this.textCaptureMode.isEnabled = false;
    this.stopCamera();
  }

  stopCamera() {
    if (this.camera) {
      this.camera.switchToDesiredState(FrameSourceState.Off);
    }
  }

  startCamera() {
    //Set up the camera
    if (!this.camera) {
      this.camera = Camera.default;
      this.dataCaptureContext.setFrameSource(this.camera);
      const cameraSettings = new CameraSettings();
      cameraSettings.preferredResolution = VideoResolution.FullHD;
      this?.camera?.applySettings(cameraSettings);
    }
    requestCameraPermissionsIfNeeded()
      .then(() => this.camera.switchToDesiredState(FrameSourceState.On))
      .catch(() => BackHandler.exitApp());
  }

  setupScanning() {
    //const settings = new BarcodeCaptureSettings();

    // Limit the scanning area
    let dataCaptureView = this.viewRef.current;
    dataCaptureView.scanAreaMargins = new MarginsWithUnit(
      new NumberWithUnit(0.1, MeasureUnit.fraction), //left
      new NumberWithUnit(0.1, MeasureUnit.fraction), //right
      new NumberWithUnit(0.45, MeasureUnit.fraction), //top
      new NumberWithUnit(0.5, MeasureUnit.fraction) //bottom
    );

    // Set up TextCapture settings
    let vinJson = {
      regex: '[A-Z0-9]{17}',
      characterWhitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
    };
    const settings = TextCaptureSettings.fromJSON(vinJson);

    // Create an instance of TextCapture
    this.textCaptureMode = TextCapture.forContext(
      this.dataCaptureContext,
      settings
    );

    // Set up a listener to capture the scanning events
    this.textCaptureListener = {
      didCaptureText: (_, session) => {
        const capturedText = session.newlyCapturedTexts[0]; // Get the captured text

        // Pause scanning until the alert goes away
        this.textCaptureMode.isEnabled = false;

        this.props.capturedValue(capturedText.value);
      },
    };
    this.textCaptureMode.addListener(this.textCaptureListener);

    // Set up the UI
    this.overlay = TextCaptureOverlay.withTextCaptureForView(
      this.textCaptureMode,
      this.viewRef.current
    );
    this.overlay.viewfinder = new RectangularViewfinder();

    // Degug setting to show the scanning area and configure it according to the requirements
    this.overlay.shouldShowScanAreaGuides = true;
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
