/* eslint-disable no-lone-blocks */
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Alert,
  PermissionsAndroid,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import RNFS from 'react-native-fs';
import {Bubble, GiftedChat, MessageText, Time} from 'react-native-gifted-chat';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  ArrowButton,
  ChatInputToolbar,
  EditReview,
  Header,
  Image,
  Loader,
  Modal,
  StatusBar,
  Button,
} from '../../Components';
import {
  currentDate,
  FONT_SIZE,
  IOS,
  PermissionRequest,
  Toast_Types,
  UserRole,
  VenddeAgency,
} from '../../Constants';
import {ChatActions, MuverActions} from '../../Constants/ActionNames';
import {ChatContext} from '../../Context';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../Themes';

import {
  actualDownload,
  catchError,
  checkPermission,
  GetUniqueChannelName,
} from '../../Utilities';
import CameraModal from '../CameraModal/CameraModal';
import MuverDetail from '../MuverDetails/MuverDetails';
import {
  ChatRBSheet,
  DocumentView,
  ImageView,
  ReviewRequest,
} from './chatComponents';
import InfoModal from './InfoModal';

const sendMessage = Colors?.primaryButtonDark;
const recieveMessage = Colors?.optionsView;

const ChatRoomVenddelear = ({route, navigation}: any) => {
  const dispatch = useDispatch();
  const {item, from} = route?.params;
  const ChatContextState: any = useContext(ChatContext);

  const giftedChatscrollRef = useRef();
  const messagePaginatorRef = useRef();
  const chatClientChannel = useRef();
  const user = useSelector((state: IState) => state?.user?.user);

  const selectedPipeLine = useSelector(
    (state: IState) => state?.pipeline?.selectedPipeLine
  );
  const setSelectedMemberPipeline = useSelector(
    (state: IState) => state?.pipeline?.setSelectedMemberPipeline
  );
  const [showCameraModal, setshowCameraModal] = useState(false);

  const [loading, setloading]: any = useState(true);
  const [addNoteModalvisible, setaddNoteModalvisible]: any = useState(false);
  const [androidAutoCorrectFix, setandroidAutoCorrectFix]: any = useState(true);
  const [notes, setnotes]: any = useState('');
  const [marginBottom, setmarginBottom]: any = useState(responsiveHeight(2));
  const [modalVisible, setmodalVisible]: any = useState(false);
  const [Messages, setMessages]: any = useState([]);
  const [typing, settyping]: any = useState(false);
  const [paginationLoading, setpaginationLoading]: any = useState(false);
  const [muverModal, setmuverModal]: any = useState(false);
  const [reviewModal, setreviewModal]: any = useState(false);
  const [captureCameraImage, setcaptureCameraImage]: any = useState([
    {
      image: null,
      imageType: 1,
    },
  ]);
  const [isSubscribed, setisSubscribed]: any = useState(
    item?.isSubscribedByCurrentUser
  );
  const [reviewData, setreviewData]: any = useState({
    userFromId: user?.userId,
    rating: 0,
    Comments: '',
    reviewType: 2,
    reviewId: 0,
    UserToId: 0,
    imageUrl2: '',
    imageUrl3: '',
    imageUrl4: '',
    imageUrl5: '',
  });
  const getUser = (forChannelName?: any) => {
    if (from === ROUTE.PipeLineMuvologistChat) {
      return selectedPipeLine?.assignedUser;
    }
    return user?.roleId === UserRole?.venddealler && forChannelName
      ? {userId: 1}
      : user;
  };
  const getUserChatWith = () => {
    if (from === ROUTE.PipeLineMuvologistChat) {
      return setSelectedMemberPipeline;
    } else if (from === ROUTE.PipeLineMuverChat) {
      return selectedPipeLine?.assignedUser;
    } else if (from === ROUTE.PipeLineMemberChat) {
      return setSelectedMemberPipeline;
    } else if (from === ROUTE.VENDDEAGENCY) {
      return VenddeAgency;
    }

    return item;
  };
  useEffect(() => {
    const payload = {
      userId: getUserChatWith()?.userId,
      param: null,
    };
    dispatch(ChatActions.initiateChatRequest(payload));
    setloading(true);
    setMessages([]);

    getChat();
  }, [setSelectedMemberPipeline, selectedPipeLine]);

  const onNewMessageAdded = (message: any) => {
    if (message?.type === 'media') {
      message?.media?.getContentTemporaryUrl().then(function (url: any) {
        const contentType = message?.state?.media?.contentType;

        setMessages((p) => [
          {
            _id: message?.index,
            author: message?.author,
            image: url,
            url: url,
            timeStamp: message?.state?.timestamp,
            createdAt: message?.state?.timestamp,
            type: 'Media',
            contentType: contentType,
            fileName: message?.media?.state?.filename,
            message: message,
            user: {
              _id: message?.author === getUser()?.email ? 1 : 2,
              name:
                message?.author === getUser()?.email
                  ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                  : `${getUserChatWith()?.firstName}  ${
                      getUserChatWith()?.lastName
                    }`,
            },
          },
          ...p,
        ]);
      });
    } else {
      setMessages((p: any) => [
        {
          _id: message?.index,
          author: message?.author,
          text: message?.body,
          url: '',
          timeStamp: message?.state?.timestamp,
          createdAt: message?.state?.timestamp,
          type: 'Raw',
          contentType: '',
          fileName: null,
          att: message?.attributes[0],
          user: {
            _id: message?.author === getUser()?.email ? 1 : 2,
            name:
              message?.author === getUser()?.email
                ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                : `${getUserChatWith()?.firstName}  ${
                    getUserChatWith()?.lastName
                  }`,
          },
        },
        ...p,
      ]);
    }
  };

  const getChatInPromise = (channelName: any) => {
    // new Promise((resolve, reject) => {
    //   {
    ChatContextState?.getMessageList(channelName)
      .then(receivedMessagePaginator)

      .then(() => {
        ChatContextState?.chatChannel?.current.on(
          'typingStarted',
          function (member) {
            settyping(true);
          }
        );

        ChatContextState?.chatChannel?.current.on(
          'typingEnded',
          function (member) {
            settyping(false);
          }
        );
        ChatContextState?.chatChannel?.current.on(
          'messageAdded',
          function (message) {
            onNewMessageAdded(message);
          }
        );
      })
      .catch((e) => {
        closeLoader();
      });
  };

  const getChat = async () => {
    setMessages([]);
    let channelName = GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId
    );

    try {
      await getChatInPromise(channelName);
    } catch (err) {
      closeLoader();
    }
  };

  const closeLoader = () => {
    setloading(false);
  };
  const refRBSheet = useRef();
  const openOptionsSheet = () => {
    refRBSheet.current.open();
  };

  const receivedMessagePaginator = (messagePaginator: any) => {
    if (messagePaginatorRef.current !== messagePaginator) {
      let tempList: any = [];
      messagePaginatorRef.current = messagePaginator;
      messagePaginator.items.forEach(function (message: any) {
        ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(
          message?.index
        );

        if (message.type === 'media') {
          setloading(false);

          tempList = [
            {
              _id: message.index,
              author: message.author,
              image: 'XVSDSFhnedgh',
              url: '',
              createdAt: message?.state?.timestamp,
              timeStamp: message?.state?.timestamp,
              type: 'Media',
              contentType: message?.media?.state?.contentType,
              fileName: message?.media?.state?.filename,
              message: message,
              fileSize: message?.media?.state?.size,
              user: {
                _id: message.author !== getUserChatWith()?.email ? 1 : 2,
                name:
                  message.author === user?.email
                    ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                    : `${getUserChatWith()?.firstName}  ${
                        getUserChatWith()?.lastName
                      }`,
              },
            },
            ...tempList,
          ];

          setloading(false);
        } else {
          setloading(false);
          tempList = [
            {
              _id: message?.index,
              author: message?.author,
              text: message?.body?.trim(),
              url: '',
              timeStamp: message?.state?.timestamp,
              createdAt: message?.state?.timestamp,
              type: 'Raw',
              contentType: '',
              fileName: null,
              att: message?.attributes[0],
              user: {
                _id: message?.author !== getUserChatWith()?.email ? 1 : 2,
                name:
                  message?.author === user?.email
                    ? `${user?.firstName}  ${user?.lastName}`
                    : `${getUserChatWith()?.firstName}  ${
                        getUserChatWith()?.lastName
                      }`,
              },
            },
            ...tempList,
          ];

          setloading(false);
        }
      });

      setMessages((p: any) => [...p, ...tempList]);

      messagePaginatorRef.current = messagePaginator;
      setloading(false);
    } else {
    }
  };

  const onLoadMoreMessages = () => {
    setpaginationLoading(true);
    if (messagePaginatorRef.current.hasPrevPage) {
      messagePaginatorRef.current.prevPage().then(receivedMessagePaginator);
    } else {
      setpaginationLoading(false);
    }
  };

  const onSend = useCallback((newMessages = []) => {
    let channelName = GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId
    );
    let payload = {instance: channelName, message: newMessages[0].text.trim()};
    dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));
    ChatContextState?.sendMessage(
      newMessages[0].text.trim(),
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId,
      {
        authorImg: user?.imageUrl,
      },
      getUserChatWith()?.email
    );

    giftedChatscrollRef.current.scrollToBottom();
  }, []);

  const leaveANote = () => {
    let channelName = GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId
    );
    let noteWord = 'VENDDELAN';
    let result = noteWord.concat(notes);
    if (!/\S/.test(notes)) {
    } else {
      let payload = {instance: channelName, message: 'Sent a Note'};

      dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));
      ChatContextState?.sendMessage(
        result,
        getUserChatWith()?.userId,
        getUser('forChannelName')?.userId,
        {
          authorImg: user?.imageUrl,
        },
        getUserChatWith()?.email
      );
      // .then((index: any) => {
      //   ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(
      //     index + 1
      //   );
      // });
    }
    giftedChatscrollRef.current.scrollToBottom();
    closeNoteModal();
  };

  const renderBubble = (props) => {
    let type =
      props?.currentMessage?.text && props?.currentMessage?.text.includes('LAR')
        ? 'LAR'
        : props?.currentMessage?.text &&
          props?.currentMessage?.text.includes('RL')
        ? 'RL'
        : null;
    return (
      <View>
        <Bubble
          {...props}
          wrapperStyle={{
            right: [styles?.bubbleRight, type && styles?.editReviewButton],
            left: [styles?.bubbleLeft, type && styles?.editReviewButton],
          }}
        />
      </View>
    );
  };
  const renderMessage = (props: any) => {
    let type = props?.currentMessage?.text.includes('VENDDELAN')
      ? 'Note'
      : props?.currentMessage?.text.includes('LAR')
      ? 'LAR'
      : props?.currentMessage?.text.includes('RL')
      ? 'RL'
      : null;
    let localPart = '';
    let timeStamp = '';

    if (type === 'Note') {
      localPart = props?.currentMessage?.text?.replace(/VENDDELAN/g, '');
      timeStamp = currentDate(props?.currentMessage?.timeStamp).format(
        'MMM DD - hh:mm a'
      );
    } else {
    }

    return type === 'Note' ? null : type === 'LAR' || type === 'RL' ? ( // /> //   timeStamp={timeStamp} //   noteContent={localPart} //   userName={props?.currentMessage?.user?.name} // <Note
      <ReviewRequest
        userName={props?.currentMessage?.user?.name}
        noteContent={localPart}
        timeStamp={timeStamp}
        onPress={() => setreviewModal(true)}
        userRoleId={getUser()?.roleId}
        type={type}
      />
    ) : (
      <MessageText
        {...props}
        textStyle={{
          left: styles.messageTextLeft,
          right: styles.messageTextRight,
        }}
        customTextStyle={{
          fontSize: FONT_SIZE.small,
          paddingTop: responsiveFontSize(0.5),
          paddingHorizontal: responsiveFontSize(0.5),
        }}
      />
    );
  };

  const renderMessageImage = (props: any) => {
    const downloadFile = async (url: any) => {
      if (IOS) {
        actualDownload(url, `${props?.currentMessage?.fileName}`, 'url');
        return;
      }
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          actualDownload(url, `${props?.currentMessage?.fileName}`, 'url');
        } else {
          Alert.alert(
            'Permission Denied!',
            'You need to give storage permission to download the file'
          );
        }
      } catch (err) {
        console.warn(err);
      }
    };
    const onPress = async (url: any) => {
      downloadFile(url);
    };

    let type = props?.currentMessage?.contentType;
    let localPart = type.slice(0, type.indexOf('/'));

    return localPart !== 'image' ? (
      <DocumentView
        fileName={props?.currentMessage?.fileName}
        onPress={onPress}
        currentMessage={props?.currentMessage}
      />
    ) : (
      <ImageView
        imageSource={props?.currentMessage?.image}
        currentMessage={props?.currentMessage}
      />
    );
  };
  const onDocumentUpload = async () => {
    let channelName = GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId
    );

    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      const formData = new FormData();
      formData.append('file', res[0], res[0].name);

      let payload = {instance: channelName, message: 'Sent a File'};
      dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));
      ChatContextState?.sendMessage(
        formData,
        getUserChatWith()?.userId,
        getUser('forChannelName')?.userId,
        {
          authorImg: user?.imageUrl,
        },
        getUserChatWith()?.email
      );

      giftedChatscrollRef.current.scrollToBottom();
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
      } else {
        throw err;
      }
    }
  };
  const renderInputToolbar = (props: any) => {
    const sendImage = async () => {
      openCameraModal();
    };

    const onChangeText = (text: any) => {
      props?.onSend({text: text.trim()});
    };

    return !ChatContextState?.chatChannel?.current ? null : !isSubscribed ? (
      <TouchableOpacity style={styles.subscribeButton} onPress={onSubscribe}>
        <Text style={styles.subscribeButtonTitle}>Subscribe</Text>
      </TouchableOpacity>
    ) : (
      <ChatInputToolbar
        currentChannel={ChatContextState?.chatChannel?.current}
        onCameraPress={sendImage}
        props={props}
        onSend={onChangeText}
        onDocumentUpload={openOptionsSheet}
        isSubscribed={item?.isSubscribed}
      />
    );
  };
  const renderEmpty = () => {
    return from === ROUTE.PipeLineMuvologistChat ? (
      <View style={styles.noChatWrapper}>
        <Text style={[styles.noChatText, styles.invertedText]}>
          No Messages
        </Text>
      </View>
    ) : (
      <View style={styles.deleteItWrapper}>
        <View style={styles.deleteItView}>
          {getUserChatWith()?.firstName === 'Vendde' ? (
            <Image
              placeHolderType={'User'}
              style={styles.userImage}
              resizeMethod={'scale'}
              source={Images.logo}
            />
          ) : (
            <Image
              placeHolderType={'User'}
              style={styles.userImage}
              resizeMethod={'scale'}
              source={{
                uri: getUserChatWith()?.venddorThumbnail
                  ? getUserChatWith()?.venddorThumbnail
                  : getUserChatWith()?.imageUrl
                  ? getUserChatWith()?.imageUrl
                  : '',
              }}
            />
          )}
        </View>
        {ChatContextState?.chatChannel?.current ? (
          <Text style={styles.userName}>
            SAY HI TO{' '}
            {getUserChatWith()?.firstName
              ? `${
                  getUserChatWith()?.firstName +
                  ' ' +
                  getUserChatWith()?.lastName
                }`
              : `${getUserChatWith()?.venddorName}`}
          </Text>
        ) : (
          <Button
            onPress={getChat}
            title={'Reload Chat'}
            style={styles.saveButton}
            titleStyle={styles.saveButtonTitle}
          />
        )}
      </View>
    );
  };
  const closeModal = () => {
    setmodalVisible(false);
  };
  const closeNoteModal = () => {
    setnotes('');
    addNote();
    refRBSheet.current.close();
  };
  const onBack = () => {
    setMessages([]);
    if (from) {
      openMuverModal();
    } else {
      navigation.goBack();
    }
  };

  const addNote = () => {
    setaddNoteModalvisible(!addNoteModalvisible);
  };
  const addNoteFalse = () => {
    setaddNoteModalvisible(false);
  };

  const onSubscribe = () => {
    refRBSheet.current.close();
    let payload = {
      userId: getUserChatWith()?.userId,
      isSubscribed: !item?.isSubscribed,
    };

    dispatch(
      ChatActions.chatSubscribeRequest(payload, setisSubscribed(!isSubscribed))
    );
  };

  const requestAReview = () => {
    let channelName = GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId
    );
    let Word = 'LAR  ';
    let result = Word.concat('Leave A Review ');

    let payload = {instance: channelName, message: 'Request a Review'};
    dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));
    ChatContextState?.sendMessage(
      result,
      getUserChatWith()?.userId,
      getUser('forChannelName')?.userId,
      {
        authorImg: user?.imageUrl,
      },
      getUserChatWith()?.email
    );
    // .then((index) => {
    //   ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(
    //     index + 1
    //   );
    // });

    giftedChatscrollRef.current.scrollToBottom();
    refRBSheet.current.close();
  };
  const backhandler = () => {
    setreviewModal(false);
  };
  const closeReviewModal = () => {
    setreviewModal(false);
  };
  const onChangeData = (data: any) => {
    setreviewData({...reviewData, ...data});
  };
  const onSaveChanges = () => {
    if (reviewData?.Comments && reviewData.rating) {
      dispatch(MuverActions.isEditReviewsRequest(reviewData));
      let channelName = GetUniqueChannelName(
        getUserChatWith()?.userId,
        getUser('forChannelName')?.userId
      );

      let noteWord = 'RL ';
      let result = noteWord.concat('Leave You A Review');

      let payload = {instance: channelName, message: 'Review Left'};
      dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));

      ChatContextState.sendMessage(
        result,
        getUserChatWith()?.userId,
        getUser('forChannelName')?.userId,
        {
          authorImg: user?.imageUrl,
        },
        getUserChatWith()?.email
      );
      // .then((index) => {
      //   ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(
      //     index + 1
      //   );
      // });

      closeReviewModal();
    } else {
      catchError('Please first add reviews', Toast_Types.info);
    }
  };
  const closeMuverModal = () => {
    if (from) {
      navigation.navigate(from);
    }

    setmuverModal(false);
  };
  const openMuverModal = () => {
    setmuverModal(true);
  };
  const onConnectWithMuver = () => {};
  const scrollToBottomComp = () => {
    return (
      <ArrowButton
        type={'down'}
        size={responsiveFontSize(4)}
        color={Colors.black}
      />
    );
  };

  const getPhoto = (imageData: any) => {
    let channelName = GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser()?.userId
    );

    if (imageData) {
      RNFS.readFile(imageData.uri, 'base64').then((data) => {
        let Buffer = require('buffer/').Buffer;
        // TODO: why inline require? cant we use import for this ?
        data = Buffer.from(data, 'base64');
        ChatContextState?.chatChannel?.current?.sendMessage(
          {
            contentType: 'image/png',
            media: data,
          },
          {
            authorImg: user?.imageUrl,
          },
          getUserChatWith()?.email
        );
      });

      let payload = {
        instance: channelName,
        message: 'Sent a Photo',
      };
      dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));
      giftedChatscrollRef.current.scrollToBottom();
    }
  };

  const ChatTime = ({currentMessage, timeFormat}) => {
    return (
      <Time
        currentMessage={currentMessage}
        timeFormat={timeFormat}
        timeTextStyle={{
          left: {
            color: Colors?.white,
          },
        }}
      />
    );
  };

  const closeCameraModal = () => {
    setshowCameraModal(false);
  };
  const openCameraModal = () => {
    const openModal = () => {
      setshowCameraModal(true);
    };

    checkPermission(PermissionRequest.CAMERA, openModal);
  };
  return (
    <View style={styles.container}>
      <StatusBar />
      {!from ? (
        <Header
          title={
            getUserChatWith()?.firstName
              ? `${
                  getUserChatWith()?.firstName +
                  ' ' +
                  getUserChatWith()?.lastName
                }`
              : `${getUserChatWith()?.venddorName}`
          }
          type={'chat_Header'}
          onBackPress={onBack}
          typing={typing}
          picture={
            getUserChatWith()?.imageUrl
              ? getUserChatWith()?.imageUrl
              : getUserChatWith()?.venddorThumbnail
          }
        />
      ) : from === ROUTE.MARKETPLACE || from === ROUTE.ProfileInfo ? (
        <Header
          typing={typing}
          title={
            getUserChatWith()?.firstName
              ? `${
                  getUserChatWith()?.firstName +
                  ' ' +
                  getUserChatWith()?.lastName
                }`
              : `${getUserChatWith()?.venddorName}`
          }
          type={'chat_Header'}
          onBackPress={onBack}
          picture={
            getUserChatWith()?.imageUrl
              ? getUserChatWith()?.imageUrl
              : getUserChatWith()?.venddorThumbnail
          }
        />
      ) : null}
      {loading ? (
        <Loader loading={true} />
      ) : (
        <>
          <GiftedChat
            wrapInSafeArea={false}
            ref={giftedChatscrollRef}
            // bottomOffset={IOS ? responsiveHeight(5) : 0}
            isCustomViewBottom
            inverted={true}
            isLoadingEarlier={true}
            messagesContainerStyle={[{paddingBottom: marginBottom}]}
            messages={Messages}
            onSend={(messages) => onSend(messages)}
            user={{_id: 1}}
            textInputProps={[{autoCorrect: IOS || androidAutoCorrectFix}]}
            renderBubble={renderBubble}
            renderAvatar={null}
            renderMessageText={renderMessage}
            renderMessageImage={renderMessageImage}
            renderInputToolbar={renderInputToolbar}
            renderChatEmpty={renderEmpty}
            scrollToBottom={true}
            renderTime={ChatTime}
            scrollToBottomComponent={scrollToBottomComp}
            loadEarlier={paginationLoading}
            listViewProps={{
              onEndReached: () => onLoadMoreMessages(),
            }}
          />

          <RBSheet
            ref={refRBSheet}
            closeOnDragDown={true}
            closeOnPressBack={true}
            closeOnPressMask={true}
            onClose={addNoteFalse}
            customStyles={{
              wrapper: styles.rbsheetwrapper,
              draggableIcon: styles.rbsheetdraggableIcon,
              container: [
                styles.rbsheetcontainer,
                {
                  height: addNoteModalvisible
                    ? responsiveHeight(50)
                    : responsiveHeight(40),
                },
              ],
            }}>
            <ChatRBSheet
              requestAReview={requestAReview}
              onDocumentUpload={() =>
                checkPermission(
                  PermissionRequest.MEDIA_LIBRARY,
                  onDocumentUpload,
                  onDocumentUpload
                )
              }
              onSubscribe={onSubscribe}
              user={user}
              from={from}
              addNoteModalvisible={addNoteModalvisible}
              leaveANote={leaveANote}
              setnotes={setnotes}
              notes={notes}
              addNote={addNote}
              item={item}
              closeNoteModal={closeNoteModal}
              isSubscribed={isSubscribed}
              type={ROUTE.CHATROOMVENDDEALER}
            />
          </RBSheet>

          <InfoModal visible={modalVisible} closeModal={closeModal} />
        </>
      )}
      <Modal
        closeModal={closeReviewModal}
        visible={reviewModal}
        backhandler={backhandler}>
        <EditReview
          closeModal={closeReviewModal}
          item={getUserChatWith()}
          reviewData={reviewData}
          onChangeData={onChangeData}
          onSaveChanges={onSaveChanges}
          from={ROUTE.CHATROOM}
        />
      </Modal>
      <Modal closeModal={closeMuverModal} visible={muverModal}>
        <MuverDetail
          isModal
          muverDetails={item ? item : null}
          closeModal={closeMuverModal}
          onConnectWithMuver={onConnectWithMuver}
          from={ROUTE.CHATROOM}
        />
      </Modal>
      <Modal closeModal={closeCameraModal} visible={showCameraModal}>
        <CameraModal
          carOverLays={captureCameraImage}
          closeModal={closeCameraModal}
          modalType={'Chat'}
          isAllowCrop
          dontShowAlert
          currentImage={0}
          getPhoto={getPhoto}
          changeLens={true}

        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    paddingBottom: responsiveHeight(4),
    fontSize: responsiveFontSize(4),
  },
  noChatWrapper: {alignItems: 'center', justifyContent: 'center', flex: 1},
  noChatText: {color: Colors.white, fontSize: FONT_SIZE.large},
  invertedText: {transform: [{scaleY: -1}]},
  subscribeButtonTitle: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  subscribeButton: {
    marginHorizontal: responsiveWidth(2),
    backgroundColor: Colors.primaryButton,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveFontSize(5),
    height: responsiveHeight(5),
  },

  bubbleLeftWrapper: {
    alignItems: 'flex-start',
  },
  bubbleRightWrapper: {
    alignItems: 'flex-end',
  },

  bubbleLeft: {
    backgroundColor: recieveMessage,
    borderBottomRightRadius: responsiveFontSize(2),
    borderBottomLeftRadius: responsiveFontSize(2),
    borderTopRightRadius: responsiveFontSize(2),
    borderTopLeftRadius: 0,
    alignSelf: 'flex-start',
  },

  bubbleRight: {
    backgroundColor: sendMessage,
    borderBottomRightRadius: 0,
    borderBottomLeftRadius: responsiveFontSize(2),
    borderTopRightRadius: responsiveFontSize(2),
    borderTopLeftRadius: responsiveFontSize(2),
  },
  editReviewButton: {
    backgroundColor: Colors.transparent,
  },
  deleteItWrapper: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    transform: [{scaleY: -1}],
  },
  deleteItView: {
    height: responsiveHeight(15),
    width: responsiveHeight(15),
    borderRadius: responsiveHeight(15) / 2,
    overflow: 'hidden',
    marginBottom: '5%',
    marginHorizontal: '5%',
  },

  userImage: {
    height: '100%',
    width: '100%',
  },
  userName: {
    fontFamily: Fonts.bold,
    fontSize: responsiveHeight(1.7),
    color: Colors.white,
    textTransform: 'capitalize',
  },

  rbsheetdraggableIcon: {
    backgroundColor: Colors.sheetBackground,
  },
  rbsheetcontainer: {
    backgroundColor: Colors.sheetBackground,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetwrapper: {
    backgroundColor: 'transparent',
    zIndex: 60,
  },
  messageTextLeft: {
    color: Colors?.white,
    alignSelf: 'flex-start',
    marginRight: responsiveWidth(2),
    bottom: responsiveHeight(0.5),
    fontSize: FONT_SIZE.extraSmall,
    marginLeft: responsiveWidth(1),
  },
  messageTextRight: {
    color: Colors?.white,
    alignSelf: 'flex-start',
    marginRight: responsiveWidth(2),
    marginLeft: responsiveWidth(1),
    bottom: responsiveHeight(0.5),
    fontSize: FONT_SIZE.extraSmall,
  },
  saveButtonTitle: {
    color: Colors.primaryButtonText,
    fontFamily: Fonts.bold,
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    borderRadius: responsiveFontSize(5),
    justifyContent: 'center',
    marginTop: responsiveFontSize(3),
    width: responsiveWidth(70),
  },
});

export default ChatRoomVenddelear;
