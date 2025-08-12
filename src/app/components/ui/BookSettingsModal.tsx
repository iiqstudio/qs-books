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

import WhiteThemeImg from '../../../graphics/svg/text_style_white_active.svg';
import BlackThemeImg from '../../../graphics/svg/text_style_dark_active.svg';
import SepiaThemeImg from '../../../graphics/svg/text_style_sepia_active.svg';
import BlackThemeDisabledImg from '../../../graphics/svg/text_style_dark_disabled.svg';
import SepiaThemeDisabledImg from '../../../graphics/svg/text_style_sepia_disabled.svg';
import WhiteThemeDisabledImg from '../../../graphics/svg/text_style_white_disabled.svg';
import FontIncreaseImg from '../../../graphics/svg/font_black.svg';
import FontDecreaseImg from '../../../graphics/svg/font-increase.svg';

const { width, height } = Dimensions.get('window');
const getModalPosition = (position) => {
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
    handleChangeStyle?: (backgroundColor: string, filter: string, fontSize: string) => void;
    visible?: boolean;
    position?: string;
}

export const ReaderSettingsModal = ({
    visible,
    onClose,
    position,
    increaseFontSize,
    decreaseFontSize,
    handleChangeStyle

}: IProps) => {
    const [selectedTheme, setSelectedTheme] = useState('');

    const ThemeButton = ({ theme, activeImg, disabledImg }: any) => (
        <TouchableOpacity onPress={() => {
            setSelectedTheme(theme);
            if (theme === 'white') {
                handleChangeStyle('#ffffff', '', '');
            } else if (theme === 'sepia') {
                handleChangeStyle('#f0e6d2', '', '');
            } else if (theme === 'black') {
                handleChangeStyle('#000000', 'invert(1) hue-rotate(180deg)', '');
            }
        }}>
            {selectedTheme === theme ? activeImg : disabledImg}
        </TouchableOpacity>
    );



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
                            <View style={styles.fontOptionsBlock}>
                                <TouchableOpacity
                                    style={styles.fontDecrease}
                                    onPress={decreaseFontSize}>
                                    <FontIncreaseImg />
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.fontIncrease}
                                    onPress={increaseFontSize}>
                                    <FontDecreaseImg />
                                </TouchableOpacity>
                            </View>
                            <View style={styles.modalButtons}>
                                <ThemeButton
                                    theme="white"
                                    activeImg={<WhiteThemeImg />}
                                    disabledImg={<WhiteThemeDisabledImg />}
                                />

                                <ThemeButton
                                    theme="sepia"
                                    activeImg={<SepiaThemeImg />}
                                    disabledImg={<SepiaThemeDisabledImg />}
                                />

                                <ThemeButton
                                    theme="black"
                                    activeImg={<BlackThemeImg />}
                                    disabledImg={<BlackThemeDisabledImg />}
                                />
                            </View>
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
    modalButtons: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
        gap: 10,
        marginTop: 10,
        marginHorizontal: 10
    },
    fontOptionsBlock: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    fontDecrease: {
        flex: 1,
        backgroundColor: '#DCDCDC',
        color: 'black',
        borderRadius: 10,
        marginHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        height: 45
    },
    fontIncrease: {
        flex: 1,
        backgroundColor: '#DCDCDC',
        color: 'black',
        borderRadius: 10,
        marginHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        height: 45
    }
});

export default ReaderSettingsModal;
