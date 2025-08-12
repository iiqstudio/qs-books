import React from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    TouchableWithoutFeedback,
} from 'react-native';
import normalize from 'react-native-normalize';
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
export const CustomModal = ({
    isVisible,
    onClose,
    position,
    text,
    onConfirm,
    btnText,
    deleteBtnText,
    description,
    onDelete,
}: any) => {
    return (
        <Modal
            transparent={true}
            animationType="fade"
            visible={isVisible}
            onRequestClose={onClose}
        >
            <TouchableOpacity style={styles.overlay} onPress={onClose} >
                <TouchableWithoutFeedback>
                    <View style={[styles.modalContainer, getModalPosition(position)]}>
                        <View style={styles.modalContent}>
                            <Text style={styles.confirmText}>{text}</Text>
                            <Text style={styles.descriptionText}>{description}</Text>
                            <TouchableOpacity style={styles.purchaseButton} onPress={onConfirm}>
                                <Text style={styles.purchaseButtonText}>{btnText}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.purchaseButton} onPress={onDelete}>
                                <Text style={styles.purchaseButtonText}>{deleteBtnText}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    purchaseButton: {
        backgroundColor: '#575FEB',
        borderRadius: 20,
        paddingVertical: 10,
        paddingHorizontal: 20,
        width: normalize(300),
        marginVertical: 10,
    },
    purchaseButtonText: {
        color: 'white',
        fontSize: 18,
        textAlign: 'center',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(105, 105, 105, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        position: 'absolute',
        width: width - 20,
        height: height * 0.4,
        backgroundColor: '#fff',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
        marginBottom: 40,
    },
    modalContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confirmText: {
        fontSize: 25,
        lineHeight: 29,
        fontWeight: '700',
        textAlign: 'center',
        marginVertical: 10,
    },
    descriptionText: {
        fontSize: 12,
        lineHeight: 15,
        fontWeight: '600',
        textAlign: 'center',
        marginVertical: 10,
    },
    alertText: {
        fontSize: 15,
        lineHeight: 18,
        opacity: 0.5,
        marginBottom: 10,
    },
    closeButton: {
        backgroundColor: '#2196F3',
        padding: 10,
        borderRadius: 5,
    },
    closeButtonText: {
        color: '#fff',
        fontSize: 16,
    },
});
