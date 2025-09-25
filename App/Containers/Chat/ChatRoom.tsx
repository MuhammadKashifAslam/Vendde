/* eslint-disable no-lone-blocks */
import React, {
  useCallback,
  useEffect,
  useRef,
  useContext,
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
import {
  Bubble,
  Day,
  GiftedChat,
  Message,
  MessageText,
  Time,
} from 'react-native-gifted-chat';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  ArrowButton,
  Button,
  ChatInputToolbar,
  EditReview,
  EmptyScreenMessage,
  Header,
  Image,
  Loader,
  Modal,
  StatusBar,
} from '../../Components';
import {
  currentDate,
  FONT_SIZE,
  IOS,
  newDateFormat,
  PermissionRequest,
  timeDateFormat,
  Toast_Types,
} from '../../Constants';
import {ChatActions, MuverActions} from '../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
import {ChatContext} from '../../Context';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {setTokenRequest} from '../../Sagas/AuthSaga';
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
  DocumentView,
  ImageView,
  PinchPhoto,
  ReviewRequest,
} from './chatComponents';
import ChatRBSheet from './chatComponents/ChatRBSheet';
import InfoModal from './InfoModal';

const sendMessage = Colors.messageBackground;
const recieveMessage = Colors?.garageRow;

const ChatRoom = ({route, navigation}: any) => {
  const chatRef = useRef();
  const dispatch = useDispatch();
  const ChatContextState: any = useContext(ChatContext);
  const internet = useSelector((state: IState) => state.user.internet);

  const {item, from} = route?.params;
  const giftedChatscrollRef: any = useRef();
  const messagePaginatorRef: any = useRef();

  const user = useSelector((state: IState) => state?.user?.user);

  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const setSelectedMemberPipeline = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
    //setSelectedMemberPipeline
    //selectedPipelineMember
  );
  const pipeLineOverViewDetails = useSelector(
    (state: IState) => state.pipeline.pipeLineOverViewDetails
  );

  const Height = useRef(0);
  const loading = useRef(false);

  const [addNoteModalvisible, setaddNoteModalvisible] = useState(false);
  const [androidAutoCorrectFix, setandroidAutoCorrectFix] = useState(true);
  const [notes, setnotes] = useState('');
  const [PaddingBottom, setPaddingBottom] = useState(responsiveHeight(2));
  const [modalVisible, setmodalVisible] = useState(false);
  const [typing, settyping] = useState(false);
  const [Messages, setMessages]: any = useState([]);
  const [paginationLoading, setpaginationLoading] = useState(false);
  const [muverModal, setmuverModal] = useState(false);
  const [showCameraModal, setshowCameraModal] = useState(false);
  const [reviewModal, setreviewModal] = useState(false);
  const [reviewData, setreviewData] = useState({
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

  const closeLoader = () => {
    loading.current = false;
  };

  const getUser = () => {
    if (from === ROUTE.PipeLineMuvologistChat) {
      return selectedPipeLine?.assignedUser;
    }

    return user;
  };

  const getUserChatWith = () => {
    if (from === ROUTE.PipeLineMuvologistChat) {
      return setSelectedMemberPipeline;
    } else if (from === ROUTE.PipeLineMuverChat) {
      return selectedPipeLine?.assignedUser;
    } else if (from === ROUTE.PipeLineMemberChat) {
      return setSelectedMemberPipeline;
    } else if (from === ROUTE.VENDDEAGENCY) {
      const currentAgency = {
        userId: 1,
        firstName: 'Vendde',
        lastName: ' ',
        email: 'sa@vendde.ca',
        imageUrl: Images.logo,
        type: 'valuation',
        lastMessage: 'Need help? Ask us.',
      };
      let x: any = 0;
      currentAgency?.userId
        ? (currentAgency.userId = selectedPipeLine?.dealerId
            ? selectedPipeLine?.dealerId
            : 1)
        : (x = 0);
      return currentAgency;
    }
    return item;
  };

  useEffect(() => {
    loading.current = true;
    // getToken();
    setMessages([]);
    getChat();
    //  }

    return () => ChatContextState?.clearChatChannel();

    // return functionTOcancel;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setSelectedMemberPipeline, selectedPipeLine, pipeLineOverViewDetails]);
  const onNewMessageAdded = (message: any) => {
    if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
      if (ChatContextState?.joinedSecondChannel?.current) {
        ChatContextState?.joinedSecondChannel?.current.setAllMessagesRead();

        if (message.type === 'media') {
          ChatContextState?.joinedSecondChannel?.current.setAllMessagesRead();
          message.media.getContentTemporaryUrl().then(function (url: any) {
            const contentType = message?.media?.state?.contentType;

            ChatContextState?.joinedSecondChannel?.current.setAllMessagesRead();

            //   message.index
            // );
            setMessages((p: any) => [
              {
                _id: message.index,
                author: message.author,
                image: url,
                url: url,
                timeStamp: message?.media?.state?.timestamp,
                type: 'Media',
                contentType: contentType,
                createdAt: message?.state?.timestamp,

                fileName: message?.state?.filename,
                message: message,
                fileSize: message?.media?.state?.size,
                user: {
                  _id: message.author === getUser()?.email ? 1 : 2,
                  name:
                    message.author === getUser()?.email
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
          ChatContextState?.joinedSecondChannel?.current.setAllMessagesRead();

          setMessages((p: any): any[] => [
            {
              _id: message.index,
              author: message.author,
              text: message.body,
              url: '',
              timeStamp: message?.state?.timestamp,
              type: 'Raw',
              contentType: '',
              createdAt: message?.state?.timestamp,
              fileName: null,
              att: message.attributes[0],
              user: {
                _id: message.author === getUser()?.email ? 1 : 2,
                name:
                  message.author === getUser()?.email
                    ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                    : `${getUserChatWith()?.firstName}  ${
                        getUserChatWith()?.lastName
                      }`,
              },
            },
            ...p,
          ]);
        }
      } else {
        // __DEV__ && console.log(ChatContextState?.joinedSecondChannel);
      }
    } else {
      if (ChatContextState?.joinedChannel?.current) {
        ChatContextState?.chatChannel?.current.setAllMessagesRead();

        if (message.type === 'media') {
          message.media.getContentTemporaryUrl().then(function (url: any) {
            const contentType = message?.media?.state?.contentType;

            ChatContextState?.chatChannel?.current.setAllMessagesRead();

            // ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(message.index);
            setMessages((p: any) => [
              {
                _id: message.index,
                author: message.author,
                image: url,
                url: url,
                timeStamp: message?.media?.state?.timestamp,
                type: 'Media',
                contentType: contentType,
                fileName: message?.media?.state?.filename,
                message: message,
                createdAt: message?.state?.timestamp,
                fileSize: message?.media?.state?.size,
                user: {
                  _id: message.author === getUser()?.email ? 1 : 2,
                  name:
                    message.author === getUser()?.email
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
          ChatContextState?.chatChannel?.current.setAllMessagesRead();

          setMessages((p: any): any[] => [
            {
              _id: message.index,
              author: message.author,
              text: message.body,
              url: '',
              timeStamp: message?.state?.timestamp,
              type: 'Raw',
              contentType: '',
              createdAt: message?.state?.timestamp,
              fileName: null,
              att: message.attributes[0],
              user: {
                _id: message.author === getUser()?.email ? 1 : 2,
                name:
                  message.author === getUser()?.email
                    ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                    : `${getUserChatWith()?.firstName}  ${
                        getUserChatWith()?.lastName
                      }`,
              },
            },
            ...p,
          ]);
        }
      } else {
        // __DEV__ && console.log(ChatContextState?.joinedSecondChannel);
      }
    }
  };
  const getChatInPromise = (channelName: any) => {
    try {
      ChatContextState.getMessageList(channelName)
        .then(receivedMessagePaginator)
        .then(() => {
          ChatContextState?.chatClient?.current.on('tokenAboutToExpire', () => {
            ChatContextState?.getChatToken();
          });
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
        .catch(() => {
          setMessages([]);
          closeLoader();
        });
    } catch (e) {
      setMessages([]);
      closeLoader();
    }
  };
  const getSecondChatInPromise = (channelName: any) => {
    ChatContextState.getSecondMessageList(channelName)
      .then(receivedMessagePaginator)
      .then(() => {
        ChatContextState?.joinedSecondChannel?.current.on(
          'typingStarted',
          function (member) {
            settyping(true);
          }
        );

        ChatContextState?.joinedSecondChannel?.current.on(
          'typingEnded',
          function (member) {
            settyping(false);
          }
        );
        ChatContextState?.joinedSecondChannel?.current.on(
          'messageAdded',
          function (message) {
            onNewMessageAdded(message);
          }
        );
      })
      .catch((e) => {
        closeLoader();
      });

    // .catch((err) => {
    //   reject('You are not a participant of this conversation');
    // });
  };
  const renderedTime = useRef(0);

  const getChat = async () => {
    setMessages([]);
    // renderedTime.current += 3;
    // __DEV__ &&
    //   alert(
    //     JSON.stringify(
    //       getUserChatWith()?.userId + renderedTime.current,
    //       null,
    //       8
    //     )
    //   );

    let channelName = ChatContextState.GetUniqueChannelName(
      getUserChatWith()?.userId,
      //+ renderedTime.current,
      getUser()?.userId
    );

    if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
      try {
        getSecondChatInPromise(channelName);
      } catch (err) {
        closeLoader();

        catchError(err, Toast_Types.error);
      }
    } else {
      try {
        getChatInPromise(channelName);
      } catch (err) {
        closeLoader();
        catchError(err, Toast_Types.error);
      }
    }
  };
  const reloadChat = () => {
    loading.current = true;
    getChat();
  };
  const refRBSheet = useRef();
  const openOptionsSheet = () => {
    Height.current = responsiveHeight(40);
    refRBSheet.current.open();
  };
  const receivedMessagePaginator = (messagePaginator) => {
    closeLoader();
    if (messagePaginatorRef.current !== messagePaginator) {
      let tempList: any[] = [];
      messagePaginatorRef.current = messagePaginator;
      messagePaginator.items.forEach(function (message) {
        if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
          ChatContextState?.joinedSecondChannel?.current.setAllMessagesRead();
        } else {
          ChatContextState?.chatChannel?.current.setAllMessagesRead();
        }

        if (message.type === 'media') {
          loading.current = false;
          tempList = [
            {
              _id: message.index,
              author: message.author,
              image: 'XVSDSFhnedgh',
              url: '',

              timeStamp: message?.state?.timestamp,
              type: 'Media',
              contentType: message?.media?.state?.contentType,
              fileName: message?.media?.state?.filename,
              message: message,
              createdAt: message?.state?.timestamp,
              fileSize: message?.media?.state?.size,
              user: {
                _id: message.author === getUser()?.email ? 1 : 2,
                name:
                  message.author === getUser()?.email
                    ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                    : `${getUserChatWith()?.firstName}  ${
                        getUserChatWith()?.lastName
                      }`,
              },
            },
            ...tempList,
          ];

          loading.current = false;
        } else {
          loading.current = false;
          tempList = [
            {
              _id: message.index,
              author: message.author,
              text: message.body.trim(),
              url: '',
              createdAt: message?.state?.timestamp,
              timeStamp: message?.state?.timestamp,
              type: 'Raw',
              contentType: '',
              fileName: null,
              att: message.attributes[0],
              user: {
                _id: message.author === getUser()?.email ? 1 : 2,
                name:
                  message.author === getUser()?.email
                    ? `${getUser()?.firstName}  ${getUser()?.lastName}`
                    : `${getUserChatWith()?.firstName}  ${
                        getUserChatWith()?.lastName
                      }`,
              },
            },
            ...tempList,
          ];

          loading.current = false;
        }
      });

      setMessages((p) => [...p, ...tempList]);

      messagePaginatorRef.current = messagePaginator;

      loading.current = false;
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
  const addVendealer = async (list: any) => {
    if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
    } else {
      ChatContextState.addVendealer(
        ChatContextState.GetUniqueChannelName(
          getUserChatWith()?.userId,
          getUser()?.userId
        ),
        list
      );
    }
  };
  const saveChannel = async () => {
    dispatch(MuverActions.getAllVendealersRequest('', addVendealer));
  };
  const onSend = useCallback((newMessages = []) => {
    let channelName = ChatContextState.GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser()?.userId
    );
    let payload = {
      instance: channelName,
      message: newMessages[0].text.trim(),
      param: 'private',
    };
    if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
      if (ChatContextState?.joinedSecondChannel?.current) {
        ChatContextState.sendSecondMessage(
          newMessages[0].text.trim(),
          getUserChatWith()?.userId,
          getUser()?.userId,
          {
            authorImg: user?.imageUrl,
          },
          payload
        );
      } else {
        ChatContextState.sendSecondMessage(
          newMessages[0].text.trim(),
          getUserChatWith()?.userId,
          getUser()?.userId,
          {
            authorImg: user?.imageUrl,
          },
          payload,
          getUserChatWith()?.email
        );
      }
    } else {
      ChatContextState.sendMessage(
        newMessages[0].text.trim(),
        getUserChatWith()?.userId,
        getUser()?.userId,
        {
          authorImg: user?.imageUrl,
        },
        payload,
        getUserChatWith()?.email
      ).then(saveChannel);
    }

    giftedChatscrollRef.current.scrollToBottom();
  }, []);
  const leaveANote = () => {
    return;
    let channelName = ChatContextState.GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser()?.userId
    );
    let noteWord = 'VENDDELAN';
    let result = noteWord.concat(notes);
    if (!/\S/.test(notes)) {
    } else {
      let payload = {instance: channelName, message: 'Sent a Note'};
      ChatContextState.sendMessage(
        result,
        getUserChatWith()?.userId,
        getUser()?.userId,
        {
          authorImg: user?.imageUrl,
        },
        payload
      );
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
  const renderMessage = (props) => {
    // if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
    //       props?.currentMessage?._id
    //     );
    //   }
    // } else {
    //   if (ChatContextState?.chatChannel?.current) {
    //     ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(
    //       props?.currentMessage?._id
    //     );
    //   }
    // }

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
        receiverName={
          item
            ? item?.firstName + ' ' + item?.lastName
            : getUserChatWith()?.firstName + ' ' + getUserChatWith()?.lastName
        }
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
  const renderMessageImage = (props) => {
    if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
      //   props?.currentMessage?._id
      // );
    } else {
      // ChatContextState?.chatChannel?.current.advanceLastReadMessageIndex(
      //   props?.currentMessage?._id
      // );
    }

    // const actualDownload = (url) => {
    //   const localFile = `${
    //     IOS ? RNFS.DocumentDirectoryPath : RNFS.ExternalDirectoryPath
    //   }/${props?.currentMessage?.fileName}`;
    //   RNFS.readDir(
    //     IOS ? RNFS.DocumentDirectoryPath : RNFS.ExternalDirectoryPath
    //   ).then(async (result) => {
    //     const filteredList = result.filter((item, index) => {
    //       return item.path === localFile;
    //     });
    //     if (filteredList.length) {
    //       await FileViewer.open(localFile);
    //       return;
    //     } else {
    //       RNFS.downloadFile({
    //         fromUrl: url,
    //         toFile: localFile,
    //       }).promise.then(async (r) => {
    //         await FileViewer.open(localFile);
    //       });
    //     }
    //   });

    //   // const {dirs} = RNFetchBlob.fs;
    //   // RNFetchBlob.config({
    //   //   fileCache: true,
    //   //   addAndroidDownloads: {
    //   //     useDownloadManager: true,
    //   //     notification: true,
    //   //     mediaScannable: true,

    //   //     title: `${props?.currentMessage?.fileName}`,
    //   //     path: `${dirs.DownloadDir}/${props?.currentMessage?.fileName}`,
    //   //   },
    //   // })
    //   //   .fetch('GET', url, {})
    //   //   .then((res) => {   __DEV__&&    console.log(JSON.stringify(Name,null,8))
    //   //     FileViewer.open(res.path());
    //   //   })
    //   //   .catch((e) => {});
    // };

    const downloadFile = async (url) => {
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
        currentMessage={props.currentMessage}
      />
    ) : (
      <ImageView
        imageSource={props?.currentMessage?.image}
        currentMessage={props?.currentMessage}
      />
    );
  };
  const onDocumentUpload = async () => {
    let channelName = ChatContextState.GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser()?.userId
    );

    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.allFiles],
      });

      const formData = new FormData();
      formData.append('file', res[0], res[0].name);
      let payload = {instance: channelName, message: 'Sent a File'};

      if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
        ChatContextState.sendSecondMessage(
          formData,
          getUserChatWith()?.userId,
          getUser()?.userId,
          {
            authorImg: user?.imageUrl,
          },
          payload,
          getUserChatWith()?.email
        );
      } else {
        ChatContextState.sendMessage(
          formData,
          getUserChatWith()?.userId,
          getUser()?.userId,
          {
            authorImg: user?.imageUrl,
          },
          payload,
          getUserChatWith()?.email
        ).then(saveChannel);
      }

      giftedChatscrollRef.current.scrollToBottom();
      refRBSheet.current.close();
    } catch (err) {
      console.log(err);
      refRBSheet.current.close();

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

    const onChangeText = async (text: any) => {
      props.onSend({text: text.trim()});
    };
    return from === ROUTE.PipeLineMuvologistChat ? (
      <TouchableOpacity style={styles.subscribeButton} disabled={true}>
        <Text style={styles.subscribeButtonTitle}>Read Only</Text>
      </TouchableOpacity>
    ) : (
      <ChatInputToolbar
        currentChannel={
          from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY
            ? ChatContextState?.joinedSecondChannel?.current
            : ChatContextState?.joinedChannel?.current
        }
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
              source={Images.logo}
            />
          ) : (
            <Image
              placeHolderType={'User'}
              style={styles.userImage}
              source={{
                uri: getUserChatWith()?.venddorThumbnail
                  ? getUserChatWith()?.venddorThumbnail
                  : getUserChatWith()?.imageUrl
                  ? getUserChatWith()?.imageUrl
                  : getUserChatWith()?.profileImage
                  ? getUserChatWith()?.profileImage?.url
                  : '',
              }}
            />
          )}
        </View>

        {(
          from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY
            ? ChatContextState?.joinedSecondChannel?.current
            : ChatContextState?.chatChannel?.current
        ) ? (
          <Text style={styles.userName}>
            Hi I’m{' '}
            {getUserChatWith()?.firstName
              ? `${
                  getUserChatWith()?.firstName +
                  ' ' +
                  getUserChatWith()?.lastName
                }`
              : `${getUserChatWith()?.venddorName}`}{' '}
            👋🏼 How can I help you? 😄
          </Text>
        ) : (
          <Button
            onPress={reloadChat}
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
  const onBack = async () => {
    if (from) {
      if (from !== ROUTE.PipeLineMuverChat || from !== ROUTE.VENDDEAGENCY) {
      }
    } else {
      setMessages([]);
    }
    navigation.goBack();
  };
  const addNote = () => {
    Height.current = responsiveHeight(50);
    setaddNoteModalvisible(!addNoteModalvisible);
  };
  const addNoteFalse = () => {
    setaddNoteModalvisible(false);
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
  const onSubscribe = () => {
    refRBSheet.current.close();
    let payload = {
      userId: getUserChatWith()?.userId,
      isSubscribed: !item?.isSubscribed,
    };

    dispatch(ChatActions.chatSubscribeRequest(payload));
  };
  const requestAReview = () => {
    let channelName = ChatContextState.GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser()?.userId
    );
    let Word = 'LAR  ';
    let result = Word.concat('Leave A Review ');

    let payload = {instance: channelName, message: 'Request a review'};

    if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
      ChatContextState.sendSecondMessage(
        result,
        getUserChatWith()?.userId,
        getUser()?.userId,
        {
          authorImg: user?.imageUrl,
        },
        payload,
        getUserChatWith()?.email
      );
    } else {
      ChatContextState.sendMessage(
        result,
        getUserChatWith()?.userId,
        getUser()?.userId,
        {
          authorImg: user?.imageUrl,
        },
        payload,
        getUserChatWith()?.email
      ).then(saveChannel);
    }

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
  const onSaveChanges = async () => {
    if (reviewData?.Comments && reviewData.rating) {
      dispatch(MuverActions.isEditReviewsRequest(reviewData));
      let channelName = ChatContextState.GetUniqueChannelName(
        getUserChatWith()?.userId,
        getUser()?.userId
      );

      let noteWord = 'RL ';
      let result = noteWord.concat('Leave You A Review');

      let payload = {instance: channelName, message: 'Review Left'};
      if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
        ChatContextState.sendSecondMessage(
          result,
          getUserChatWith()?.userId,
          getUser()?.userId,
          {
            authorImg: user?.imageUrl,
          },
          payload,
          getUserChatWith()?.email
        );
      } else {
        ChatContextState.sendMessage(
          result,
          getUserChatWith()?.userId,
          getUser()?.userId,
          {
            authorImg: user?.imageUrl,
          },
          payload,
          getUserChatWith()?.email
        ).then(saveChannel);
      }
      closeReviewModal();
    } else {
      catchError('Please first add reviews', Toast_Types.info);
    }
  };
  const [captureCameraImage, setcaptureCameraImage]: any = useState([
    {
      image: null,
      imageType: 1,
    },
  ]);
  const closeMuverModal = () => {
    if (from) {
      navigation.navigate(from);
    }

    setmuverModal(false);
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
  const onConnectWithMuver = () => {};
  const scrollToBottomComp = () => {
    return (
      <ArrowButton
        type={'down'}
        size={responsiveFontSize(4)}
        color={Colors.black}
        style={{
          padding: responsiveFontSize(0.01),
          backgroundColor: Colors.white,
        }}
        withBackGround
      />
    );
  };
  const getPhoto = (imageData) => {
    let channelName = ChatContextState.GetUniqueChannelName(
      getUserChatWith()?.userId,
      getUser()?.userId
    );

    if (imageData) {
      RNFS.readFile(imageData.uri, 'base64').then((data) => {
        let Buffer = require('buffer/').Buffer;
        // TODO: I think we should avoide require and use import
        data = Buffer.from(data, 'base64');
        if (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY) {
          let payload = {
            instance: channelName,
            message: 'Sent a Photo',
          };
          ChatContextState.sendSecondMessage(
            {
              contentType: 'image/png',
              media: data,
            },
            getUserChatWith()?.userId,
            getUser()?.userId,
            {
              authorImg: user?.imageUrl,
            },
            payload,
            getUserChatWith()?.email
          );
        } else {
          let payload = {
            instance: channelName,
            message: 'Sent a Photo',
          };
          ChatContextState.sendMessage(
            {
              contentType: 'image/png',
              media: data,
            },
            getUserChatWith()?.userId,
            getUser()?.userId,
            {
              authorImg: user?.imageUrl,
            },
            payload,
            getUserChatWith()?.email
          ).then(saveChannel);
        }
      });

      giftedChatscrollRef.current.scrollToBottom();
    }
  };

  return (
    // <PinchPhoto uri={'https://picsum.photos/200'} />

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
          typing={typing}
          onBackPress={onBack}
          picture={
            getUserChatWith()?.imageUrl
              ? getUserChatWith()?.imageUrl
              : getUserChatWith()?.profileImage
              ? getUserChatWith()?.profileImage?.url
              : getUserChatWith()?.venddorThumbnail
          }
        />
      ) : from === ROUTE.MARKETPLACE || from === ROUTE.ProfileInfo ? (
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
          typing={typing}
          onBackPress={onBack}
          picture={
            getUserChatWith()?.imageUrl
              ? getUserChatWith()?.imageUrl
              : getUserChatWith()?.profileImage
              ? getUserChatWith()?.profileImage?.url
              : getUserChatWith()?.venddorThumbnail
          }
        />
      ) : null}
      {internet ? (
        loading.current ||
        (from === ROUTE.PipeLineMuverChat || from === ROUTE.VENDDEAGENCY
          ? pipeLineOverViewDetails?.loading
          : false) ? (
          <Loader loading={true} />
        ) : from === ROUTE.PipeLineMuverChat && !selectedPipeLine?.dealerId ? (
          <View style={styles.noChatWrapper}>
            <Text style={styles.noChatText}>
              {from === ROUTE.VENDDEAGENCY
                ? 'Venddealer will contact you soon'
                : from === ROUTE.PipeLineMuverChat &&
                  'Please Claim The Deal To Chat'}{' '}
            </Text>
          </View>
        ) : (
          <>
            <GiftedChat
              wrapInSafeArea={false}
              ref={giftedChatscrollRef}
              isCustomViewBottom
              inverted={true}
              isLoadingEarlier={true}
              messagesContainerStyle={[{paddingBottom: PaddingBottom}]}
              messages={Messages}
              onSend={(messages) => onSend(messages)}
              user={{_id: 1}}
              textInputProps={[{autoCorrect: IOS || androidAutoCorrectFix}]}
              renderBubble={renderBubble}
              renderTime={ChatTime}
              renderAvatar={null}
              renderMessageText={renderMessage}
              renderMessageImage={renderMessageImage}
              renderInputToolbar={renderInputToolbar}
              renderChatEmpty={renderEmpty}
              scrollToBottom={true}
              scrollToBottomComponent={scrollToBottomComp}
              loadEarlier={paginationLoading}
              listViewProps={{
                onEndReached: () => onLoadMoreMessages(),
              }}
              renderDay={(props) => {
                return <Day {...props} textStyle={styles.dayText} />;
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
                    height: responsiveHeight(25),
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
                To={getUserChatWith()}
                from={from}
                addNoteModalvisible={addNoteModalvisible}
                leaveANote={leaveANote}
                setnotes={setnotes}
                notes={notes}
                addNote={addNote}
                item={item}
                closeNoteModal={closeNoteModal}
              />
            </RBSheet>

            <InfoModal visible={modalVisible} closeModal={closeModal} />
          </>
        )
      ) : (
        <EmptyScreenMessage
          message={
            !internet
              ? EMPTY_List_MESSAGE.NO_INTERNET_ACCESS
              : EMPTY_List_MESSAGE.NO_DATA
          }
          style={styles.emptyComponentStyle}
        />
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
          dontShowAlert
          currentImage={0}
          getPhoto={getPhoto}
          isAllowCrop={true}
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
  bubbleLeftWrapper: {
    alignItems: 'flex-start',
  },
  dayText: {fontFamily: Fonts.bold, color: Colors.white},
  bubbleRightWrapper: {
    alignItems: 'flex-start',
  },
  editReviewButton: {
    backgroundColor: Colors.transparent,
  },

  timeContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  chat: {
    color: Colors.white,

    alignItems: 'flex-end',
    justifyContent: 'flex-end',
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
    backgroundColor: Colors.grey,
  },
  userName: {
    fontFamily: Fonts.bold,
    fontSize: responsiveHeight(1.7),
    color: Colors.white,
    textTransform: 'capitalize',
  },
  reloadText: {
    fontFamily: Fonts.bold,
    fontSize: responsiveHeight(1.8),
    color: Colors.white,
    paddingRight: responsiveWidth(1),
  },
  avatar: {
    height: responsiveFontSize(4),
    width: responsiveFontSize(4),
    borderRadius: responsiveFontSize(4) / 2,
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
  rbsheetdraggableIcon: {
    backgroundColor: Colors.searchBarPlaceholder,
    width: responsiveFontSize(10),
  },
  rbsheetcontainer: {
    backgroundColor: Colors.settingHeader,
    paddingHorizontal: 10,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetwrapper: {
    backgroundColor: 'transparent',
    zIndex: 60,
  },
  subscribeButtonTitle: {color: Colors.white},
  subscribeButton: {
    marginHorizontal: responsiveWidth(2),
    backgroundColor: Colors.optionsView,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: responsiveFontSize(5),
    height: responsiveHeight(5),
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
  emptyComponentStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatRoom;
