import React, { useState } from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    StyleSheet,
    Dimensions
} from 'react-native';
import ChatImg from '../../../graphics/svg/chat_inactive.svg';
import CopyImg from '../../../graphics/svg/copy_black.svg';
import ShareImg from '../../../graphics/svg/share_black.svg';
import { useNavigation } from '@react-navigation/native';



const { width, height } = Dimensions.get('window');
const getModalPosition = (position: any) => {
    switch (position) {
        case 'top':
            return { top: 0 };
        case 'bottom':
            return { bottom: 0 };
        case 'center':
        default:
            return { top: (height - (height * 0.4)) / 2 };
    }
};

interface IProps {
    increaseFontSize?: () => void;
    decreaseFontSize?: () => void;
    onClose?: () => void;
    visible?: boolean;
    position?: string;
    selectedText?: string;
}

export const BookActionsModal = ({
    visible,
    onClose,
    position,
    selectedText
}: IProps) => {
    const navigation = useNavigation();

    const discussHandler = () => {
        console.log('Discuss handler')
        navigation.navigate({
            name: 'Chat',
            params: {
                context: '',
                bookmark: '',
            },
        });
    }

    return (
        <Modal
            transparent={true}
            animationType="slide"
            visible={visible}
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={[styles.modalContainer, getModalPosition(position)]}>
                            <TouchableOpacity
                                // onPress={() => navigation.navigate('Chat')}
                                style={styles.contextMenuButton}>
                                <CopyImg />
                                <Text style={styles.contextMenuButtonText}>Copy</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                // onPress={() => navigation.navigate('Home')}
                                style={styles.contextMenuButton}>
                                <ShareImg />
                                <Text style={styles.contextMenuButtonText}>Share</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={discussHandler}
                                style={styles.contextMenuButton}>
                                <ChatImg />
                                <Text style={styles.contextMenuButtonText}>Discuss</Text>
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContainer: {
        position: 'absolute',
        width: width,
        height: height * 0.22,
        backgroundColor: '#F7F7F7',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingHorizontal: 10,
    },
    modalContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    contextMenuButton: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        color: 'black',
        padding: 10,
        backgroundColor: '#DCDCDC',
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 5,
    },
    contextMenuButtonText: {
        marginLeft: 10,
        color: 'black',
        fontSize: 20,
    },
});

