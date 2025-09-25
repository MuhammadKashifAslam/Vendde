import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View, Modal as MYModal} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
  useResponsiveFontSize,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Button, DocumentUploadDesign, Header, Loader, Modal} from '..';
import {
  Documents_List,
  FONT_SIZE,
  FunnelTypes,
  ICON_SIZE,
  SIZE,
} from '../../Constants';
import {FunnelActions, PipeLineActions} from '../../Constants/ActionNames';
import {FullScreenImageView} from '../../Containers/Chat/chatComponents';
import {SharedDocument} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import {keyExtractor} from '../../Utilities';
import PipeLineHeader from '../PipeLineHeader/PipeLineHeader';
import ShowPDF from '../ShowPDF/ShowPDF';
export interface Props {
  usedIn?: any;
  item?: any;
  getAllDocuments?: any;
  closeModal?: any;
}
const ModalComponent = ({
  usedIn,
  item,
  getAllDocuments,
  closeModal,
  onPressDocument,
}: any) => {
  const dispatch = useDispatch();
  const selectedPipelineMember = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
  );
  const [documentsList, setdocumentsList] = useState(
    cloneDeep([
      {isLicense: true, title: 'Driver’s Licence'},
      ...Documents_List(),
      (item?.orderFunnel?.isCompleted && usedIn === ROUTE.MYCARS) ||
      usedIn === ROUTE.SOLDPURCHASE ||
      usedIn === ROUTE.PipeLineMemberChat
        ? {
            showPdf: true,
            title: 'Agreement',
            image: 'https://staging.vendde.com/assets/images/pdf-icon.jpg',
          }
        : null,
    ])
  );
  const user = useSelector((state: IState) => state?.user?.user);
  const pipeLineOverViewDetails = useSelector(
    (state: IState) => state.pipeline.pipeLineOverViewDetails
  );
  const [pdfVisible, setpdfVisible] = useState(false);

  useEffect(() => {
    let data = {
      garageId:
        usedIn === ROUTE.PipeLineMemberChat
          ? item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
            ? item?.orderFunnel?.tradeInGarageId
              ? item?.orderFunnel?.tradeInGarageId
              : item?.orderFunnel?.garageId
            : item?.orderFunnel?.garageId
          : item?.garageId,
      // item?.garageId,
      addedById:
        usedIn === ROUTE.SOLDPURCHASE
          ? user?.userId
          : usedIn === ROUTE.PipeLineMemberChat
          ? selectedPipelineMember?.userId
          : item?.addedById,
    };
    dispatch(PipeLineActions.getAllDocumentsRequest(data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);
  const closePdf = () => {
    setpdfVisible(!pdfVisible);
  };
  useEffect(() => {
    let docList = getAllDocuments?.data;
    if (usedIn === ROUTE.MYCARS) {
      if (user?.licenseImageFront) {
        let l = documentsList;
        let image = {
          uri: user?.licenseImageFront,
        };
        l[0].image = image;
        setdocumentsList([...l]);
      }
    } else {
      if (pipeLineOverViewDetails?.data?.item?.member?.licenseImageFront) {
        let l = documentsList;
        let image = {
          uri: pipeLineOverViewDetails?.data?.item?.member?.licenseImageFront,
        };
        l[0].image = image;
        setdocumentsList([...l]);
      }
    }
    if (docList?.length) {
      const newArr = documentsList.map((item: any) => {
        const found = docList.find((docItem: any) => {
          return docItem.attachmentType === item?.imageType;
        });

        if (found) {
          item.image = {
            uri: found.imagePath,
          };
        }

        return item;
      });

      setdocumentsList([...newArr]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getAllDocuments?.data]);
  const showPDF = () => {
    let Payload = {
      garageId: item?.garageId,
      pDFGenerateType: item?.orderFunnel
        ? item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
          item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
          ? 1
          : 2
        : item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
          item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
        ? 1
        : 2,
      orderFunnelId: item?.orderFunnel
        ? item?.orderFunnel?.orderFunnelId
        : item?.garageOrderFunnels?.orderFunnelId,
    };
    dispatch(FunnelActions.getPDFRequest(Payload));
    setpdfVisible(!pdfVisible);
  };

  const renderItem = ({item: listItem}: any) => {
    return listItem?.image || listItem?.isLicense ? (
      <DocumentUploadDesign
        showPDF={showPDF}
        vehicle={item}
        item={listItem}
        onPressDocument={onPressDocument}
        getAllDocuments={getAllDocuments}
      />
    ) : null;
  };

  return (
    <View style={styles.modalContainer}>
      {usedIn === ROUTE.MYCARS || usedIn === ROUTE.SOLDPURCHASE ? (
        <Header style={styles?.headerStyle} onBackPress={closeModal} />
      ) : (
        <PipeLineHeader
          style={styles?.headerStyle}
          onBackPress={closeModal}
          imageStyle={styles?.image}
          item={selectedPipelineMember}
          title={'Scarlett Johanson'}
          subTitle={'Montreal, QC'}
        />
      )}

      {getAllDocuments?.loading ? (
        <Loader usedIn={'documents'} loading={true} />
      ) : (
        <FlatList
          ListHeaderComponent={
            <View style={styles?.Connected}>
              <SharedDocument width={ICON_SIZE.m} height={ICON_SIZE.m} />
              <Text style={styles.middle}>Shared Documents</Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
          data={documentsList}
          style={styles?.flatList}
          numColumns={2}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          contentContainerStyle={styles.contentContainerStyle}
        />
      )}
      <MYModal onRequestClose={closePdf} visible={pdfVisible}>
        <ShowPDF closeModal={() => setpdfVisible(!pdfVisible)} />
      </MYModal>
    </View>
  );
};

const ShareDocuments: React.FC<Props> = ({item, usedIn}) => {
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);
  const [fullSizeImage, setfullSizeImage] = useState(false);
  const [listModal, setlistModal] = useState(false);
  const [imageSource, setimageSource] = useState(null);
  const getAllDocuments = useSelector(
    (state: IState) => state.pipeline.getAllDocuments
  );
  const onSharedDocumentPress = () => {
    setVisible(true);
    setlistModal(true);
  };

  const closeModal = () => {
    dispatch(PipeLineActions.getAllDocumentsSuccess(null));
    setVisible(!visible);
  };

  const onPressDocument = (item: any) => {
    setimageSource(item?.uri);
    setfullSizeImage(true);
    // setVisible(false);
    setlistModal(false);
  };

  const closeFullScreen = () => {
    setVisible(true);
    setlistModal(true);
    setfullSizeImage(false);
  };
  return (
    <>
      <Button
        onPress={onSharedDocumentPress}
        title={'Documents'}
        style={styles.Colorfulbutton}
        titleStyle={styles.buttonTitle}
      />

      {/* <FullScreenImageView
        imageSource={imageSource}
        closeModal={closeFullScreen}
        visible={fullSizeImage}
      /> */}

      <Modal statusBarTranslucent visible={visible} closeModal={closeModal}>
        {listModal ? (
          <ModalComponent
            closeModal={closeModal}
            item={item}
            usedIn={usedIn}
            getAllDocuments={getAllDocuments}
            onPressDocument={onPressDocument}
          />
        ) : fullSizeImage ? (
          <FullScreenImageView
            imageSource={imageSource}
            closeModal={closeFullScreen}
            visible={fullSizeImage}
          />
        ) : null}
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {},
  modalContainer: {
    width: responsiveWidth(100),
    backgroundColor: Colors.blackLight,
    flex: 1,
  },
  middle: {
    color: Colors?.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZE?.x1Large,
    marginLeft: responsiveWidth(2.5),
    textTransform: 'uppercase',
  },
  textStyle: {
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.8),
    color: Colors.lightText,
  },
  flatList: {
    alignSelf: 'center',
  },
  contentContainerStyle: {
    // paddingTop: '5%',
    ...LISTPADDINGBOTTOM,
  },
  image: {
    marginRight: 0,
  },

  Connected: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: responsiveHeight(6),
    bottom: responsiveHeight(2),
  },
  Colorfulbutton: {
    width: responsiveWidth(90),
    // marginRight: responsiveWidth(5),
    // ...BORDERRADIUS,
    height: SIZE.medium,
    marginTop: responsiveFontSize(0.5),
    alignSelf: 'center',
    backgroundColor: Colors.newWhite,
    ...BORDERRADIUSNew,
  },
  buttonTitle: {
    // textTransform: 'none',
    fontSize: FONT_SIZE.ls,
    // fontFamily: Fonts.bold,
  },
  headerStyle: {
    width: responsiveWidth(100),
    alignSelf: 'center',
    paddingRight: '4%',
  },

  header: {
    backgroundColor: Colors.blackLight,
  },
});

export default ShareDocuments;
