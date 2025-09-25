import React from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../../Themes';
import MultiLineTextInput from '../../../Components/MultiLineTextInput/MultiLineTextInput';
import {FONT_SIZE, ICON_SIZE, UserRole} from '../../../Constants';
import {
  Attachment,
  CrosswithCircle,
  LocationPin,
  NoteIcon,
  Star,
  Tick,
} from '../../../Images/SVGIcons/SvgIcons';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import {ROUTE} from '../../../Navigation/RouteNames';
import {UserData} from '../../../Models/UserData';

export interface Props {
  item?: any;
  addNote?: any;
  notes?: any;
  setnotes?(value): void;
  closeNoteModal?: any;
  leaveANote?: any;
  addNoteModalvisible?: any;
  from?: any;
  user?: UserData;
  onSubscribe?: any;
  onDocumentUpload?: any;
  requestAReview?: any;
  isSubscribed?: any;
  type?: any;
  To?: any;
}

const ChatRBSheet: React.FC<Props> = ({
  closeNoteModal,
  item,
  addNote,
  notes,
  setnotes,
  leaveANote,
  addNoteModalvisible,
  from,
  To,
  user,
  onSubscribe,
  onDocumentUpload,
  requestAReview,
  isSubscribed,
  type,
}) => {
  return type === ROUTE.CHATROOMVENDDEALER ? (
    <View style={styles.sheetComponentContainer}>
      {addNoteModalvisible ? null : (
        // <View
        //   style={{
        //     paddingBottom: responsiveFontSize(2),
        //     paddingHorizontal: responsiveFontSize(5),
        //     alignItems: 'center',
        //     justifyContent: 'center',
        //   }}>
        //   {/* <View
        //     style={{
        //       flexDirection: 'row',
        //       justifyContent: 'center',
        //       alignItems: 'center',
        //       paddingBottom: responsiveFontSize(2),
        //     }}>
        //     <NoteIcon
        //       height={ICON_SIZE.m}
        //       width={ICON_SIZE.m}
        //       color={Colors.white}
        //     />
        //     <Text style={styles.noteTitle}>Leave a Note</Text>
        //   </View> */}

        //   <View>
        //     <MultiLineTextInput
        //       textInputStyle={[
        //         styles.textInputStyle,
        //         styles.multiLineTextInput,
        //       ]}
        //       maxLength={5000}
        //       style={[styles.vehicleStory, styles.multiLineTextInput]}
        //       placeholderTextColor={Colors.white}
        //       containerStyle={styles.multiLineTextInput}
        //       value={notes}
        //       showLength={true}
        //       optional
        //       placeHolderText={'Text Message ...'}
        //       onChangeText={(text) => setnotes(text)}
        //     />
        //   </View>
        //   <View style={styles.buttonsWrapper}>
        //     <TouchableOpacity onPress={closeNoteModal} style={styles.Button}>
        //       <CrosswithCircle
        //         height={responsiveFontSize(3)}
        //         width={responsiveFontSize(3)}
        //         color={Colors.white}
        //       />
        //     </TouchableOpacity>

        //     <TouchableOpacity
        //       disabled={notes && /\S/.test(notes) ? false : true}
        //       onPress={leaveANote}
        //       style={[
        //         styles.Button,
        //         notes && /\S/.test(notes) && styles.buttonColor,
        //       ]}>
        //       <LocationPin
        //         height={responsiveFontSize(3)}
        //         width={responsiveFontSize(3)}
        //         color={Colors.white}
        //       />
        //     </TouchableOpacity>
        //   </View>
        // </View>
        <>
          {user?.roleId === UserRole?.venddealler &&
            from !== ROUTE.PipeLineMuvologistChat &&
            from !== ROUTE.PipeLineMuverChat && (
              <TouchableOpacity style={styles.rowWrapper} onPress={onSubscribe}>
                <View style={styles.iconWrapper}>
                  <Tick
                    height={ICON_SIZE.m}
                    width={ICON_SIZE.m}
                    color={Colors.white}
                  />
                </View>
                <View>
                  <Text style={styles.rowText}>
                    {isSubscribed ? 'Unsubscribe' : 'Subscribe'}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          {(type === ROUTE.CHATROOMVENDDEALER && from === undefined) ||
            (item?.userId === 1 && To?.roleId !== 2) || (
              <TouchableOpacity
                style={[styles.rowWrapper, {opacity: 0.2}]}
                disabled={true}
                onPress={requestAReview}>
                <View style={styles.iconWrapper}>
                  <Star
                    height={ICON_SIZE.m}
                    width={ICON_SIZE.m}
                    color={Colors.white}
                  />
                </View>
                <View>
                  <Text style={styles.rowText}>Request a Review</Text>
                </View>
              </TouchableOpacity>
            )}

          <TouchableOpacity
            style={styles.rowWrapper}
            onPress={onDocumentUpload}
            disabled={false}>
            <View style={styles.iconWrapper}>
              <Attachment
                height={ICON_SIZE.m}
                width={ICON_SIZE.m}
                color={Colors.white}
              />
            </View>
            <View>
              <Text style={styles.rowText}>Add Attachment</Text>
            </View>
          </TouchableOpacity>
          {/* <TouchableOpacity
            style={styles.rowWrapper}
            onPress={addNote}
            disabled={false}>
            <View style={styles.iconWrapper}>
              <NoteIcon
                height={ICON_SIZE.m}
                width={ICON_SIZE.m}
                color={Colors.white}
              />
            </View>
            <View>
              <Text style={styles.rowText}>Leave a note</Text>
            </View>
          </TouchableOpacity> */}
        </>
      )}
    </View>
  ) : (
    <View style={styles.sheetComponentContainer}>
      {addNoteModalvisible ? null : (
        // <View
        //   style={{
        //     paddingBottom: responsiveFontSize(2),
        //     paddingHorizontal: responsiveFontSize(5),
        //     alignItems: 'center',
        //     justifyContent: 'center',
        //   }}>
        //   {/* <View
        //     style={{
        //       flexDirection: 'row',
        //       justifyContent: 'center',
        //       alignItems: 'center',
        //       paddingBottom: responsiveFontSize(2),
        //     }}>
        //     <NoteIcon
        //       height={ICON_SIZE.m}
        //       width={ICON_SIZE.m}
        //       color={Colors.white}
        //     />
        //     <Text style={styles.noteTitle}>Leave a Note</Text>
        //   </View> */}

        //   <View>
        //     <MultiLineTextInput
        //       textInputStyle={[
        //         styles.textInputStyle,
        //         styles.multiLineTextInput,
        //       ]}
        //       maxLength={5000}
        //       style={[styles.vehicleStory, styles.multiLineTextInput]}
        //       placeholderTextColor={Colors.white}
        //       containerStyle={styles.multiLineTextInput}
        //       value={notes}
        //       showLength={true}
        //       optional
        //       placeHolderText={'Text Message ...'}
        //       onChangeText={(text) => setnotes(text)}
        //     />
        //   </View>
        //   <View style={styles.buttonsWrapper}>
        //     <TouchableOpacity onPress={closeNoteModal} style={styles.Button}>
        //       <CrosswithCircle
        //         height={responsiveFontSize(3)}
        //         width={responsiveFontSize(3)}
        //         color={Colors.white}
        //       />
        //     </TouchableOpacity>

        //     <TouchableOpacity
        //       disabled={notes && /\S/.test(notes) ? false : true}
        //       onPress={leaveANote}
        //       style={[
        //         styles.Button,
        //         notes && /\S/.test(notes) && styles.buttonColor,
        //       ]}>
        //       <LocationPin
        //         height={responsiveFontSize(3)}
        //         width={responsiveFontSize(3)}
        //         color={Colors.white}
        //       />
        //     </TouchableOpacity>
        //   </View>
        // </View>
        <>
          {item?.userId === 1 ? null : (
            <TouchableOpacity
              style={[
                styles.rowWrapper,
                user?.roleId === UserRole?.venddor && To?.roleId < 2
                  ? {}
                  : {opacity: 0.2},
              ]}
              disabled={
                user?.roleId === UserRole?.venddor && To?.roleId < 2
                  ? false
                  : true
              }
              onPress={requestAReview}>
              <View style={styles.iconWrapper}>
                <Star
                  height={ICON_SIZE.m}
                  width={ICON_SIZE.m}
                  color={Colors.white}
                />
              </View>
              <View>
                <Text style={styles.rowText}>Request a Review</Text>
              </View>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.rowWrapper}
            onPress={onDocumentUpload}>
            <View style={styles.iconWrapper}>
              <Attachment
                height={ICON_SIZE.m}
                width={ICON_SIZE.m}
                color={Colors.white}
              />
            </View>
            <View>
              <Text style={styles.rowText}>Add Attachment</Text>
            </View>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.rowWrapper} onPress={addNote}>
            <View style={styles.iconWrapper}>
              <NoteIcon
                height={ICON_SIZE.m}
                width={ICON_SIZE.m}
                color={Colors.white}
              />
            </View>
            <View>
              <Text style={styles.rowText}>Leave a note</Text>
            </View>
          </TouchableOpacity> */}
        </>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  sheetComponentContainer: {
    // backgroundColor: Colors.primaryButtonDark,
    width: '100%',
    height: '100%',
  },
  multiLineTextInput: {
    height: responsiveHeight(21),
    alignSelf: 'center',
    width: responsiveWidth(90),
  },
  textInputStyle: {
    color: Colors.white,
    backgroundColor: Colors.primaryBorderColor,
  },
  vehicleStory: {
    marginBottom: responsiveHeight(2),
  },
  rowWrapper: {
    flexDirection: 'row',
    paddingVertical: responsiveHeight(3),
    alignItems: 'center',
  },
  rowText: {
    color: Colors.white,
    // fontWeight: 'bold',
    fontSize: responsiveFontSize(2.4),
  },
  iconWrapper: {marginHorizontal: '5%'},
  bubbleLeftWrapper: {
    alignItems: 'flex-start',
  },
  noteTitle: {
    color: Colors.white,
    paddingLeft: responsiveFontSize(1),
    fontSize: FONT_SIZE.large,
    fontWeight: 'bold',
  },
  buttonsWrapper: {
    flexDirection: 'row',

    marginTop: responsiveFontSize(10),
  },
  Button: {
    width: responsiveWidth(40),
    height: responsiveHeight(7),
    backgroundColor: Colors.dimWhite,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    marginHorizontal: responsiveFontSize(1),
  },
  buttonColor: {backgroundColor: Colors.primaryButton},
  sendButton: {
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    justifyContent: 'center',
    marginTop: responsiveFontSize(10),
    width: responsiveWidth(40),
  },
  sendButtonTitle: {
    color: Colors.primaryButtonText,
    fontFamily: Fonts.bold,
    fontSize: Fonts.size.tiny + 2,
  },
  disabledSendButton: {
    backgroundColor: Colors.primary,
    opacity: 0.5,

    ...BORDERRADIUS,
    justifyContent: 'center',
    marginTop: responsiveFontSize(10),
    width: responsiveWidth(40),
  },
});

export default ChatRBSheet;
