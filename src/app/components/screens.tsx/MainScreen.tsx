import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useState, useEffect, useContext } from "react";
import { SafeAreaView, ScrollView, Text, View, TouchableOpacity, StyleSheet } from "react-native";
import normalize from "react-native-normalize";
import { Card, Chip } from "react-native-paper";
import config from "../../../config";
import BottomNav from "../BottomNav";
import CloseSvg from '../../../graphics/svg/close.svg';
import localum from "../../../config/localum";
import { AppContext } from "../../context/AppProvider";
import topicTitles from '../../../data/topics.json';
import RandomParagraphComponent from "../RandomParagraphComponent";
import { StarRating } from "../ui/StarRating";

const requestEmailReview = () => {
    if (Rate.openMail('small rate', 'holy@qstudio.org ')) {
        AsyncStorage.setItem('main_rated', 'true');
    }
};

const requestReview = item => {
    // if (item == 1) requestEmailReview();
    if (item == 1) console.log('')
    // item == 4 // do nothing
    else if (item == 5) requestReviewNative();
};

const renderStars = (selectedItem, setSelectedItem, setIsRated) => {
    return (
        <Card style={styles.block} mode="contained">
            <Card.Content>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <Text
                        style={{
                            fontSize: normalize(19.5),
                            color: 'black',
                            fontWeight: 'bold',
                            fontFamily: 'Inter',
                        }}>
                        {localum().RateUsSubtitle}
                    </Text>
                    <TouchableOpacity
                        onPress={() => {
                            AsyncStorage.setItem('main_rated', JSON.stringify(true));
                            setIsRated(true);
                        }}>
                        <CloseSvg />
                    </TouchableOpacity>
                </View>
                <View style={{ marginTop: 10 }}>
                    {/* {[1, 2, 3, 4, 5].map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={{ ...styles.row, marginHorizontal: 0 }}
                                onPress={() => {
                                    setSelectedItem(item);
                                    requestReview(item);
                                }}>
                                {selectedItem >= item ? <StarGold /> : <StarGrey />}
                            </TouchableOpacity>
                        );
                    })} */}
                    <StarRating />
                </View>
            </Card.Content>
        </Card>
    );
};


export const MainScreen = () => {
    const [isRated, setIsRated] = useState(false);
    const { deviceCurrentInfo }: any = useContext(AppContext);
    const [dataFromServer, setDataFromServer] = useState();
    const navigation = useNavigation();
    // console.log('deviceCurrentInfo =>>>>>>>', deviceCurrentInfo)

    useEffect(() => {
        fetch('https://holy.qstudio.org/api/v1/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(deviceCurrentInfo),
        })
            .then(response => response.json())
            .then(data => {
                setDataFromServer(data);
                // console.log('Success:', data.appSettings.promptSamples);
            })
            .catch((error) => {
                console.error('Error:', error);
            });
    }, [deviceCurrentInfo])

    const [selectedRating, setSelectedRating] = useState(0);

    const onChipPressHandler = (topic: any) => {
        navigation.navigate({
            name: 'IIQuestionsScreen',
            params: {
                topic: topic,
            },
        });
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                keyboardShouldPersistTaps={'handled'}
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}>
                <RandomParagraphComponent />
                {/* 2nd block */}
                {isRated
                    ? null
                    : renderStars(selectedRating, setSelectedRating, setIsRated)}

                {/* Блок "Темы" */}
                <Card style={styles.block} mode="contained">
                    <Card.Content>
                        <Text style={styles.blockTitle}>
                            {localum().AskAbout}
                        </Text>
                        <View
                            style={{ marginTop: 20, flexDirection: 'row', flexWrap: 'wrap' }}>
                            {dataFromServer?.appSettings?.promptSamples?.map((item: any) => item.header).map((el: any, index: number) => {
                                return (
                                    <Chip
                                        key={index}
                                        textStyle={{ color: '#056FDD' }}
                                        style={styles.chip}
                                        onPress={() => onChipPressHandler(el)}
                                    >
                                        {el}
                                    </Chip>
                                );
                            })}
                        </View>
                    </Card.Content>
                </Card>
            </ScrollView>
            <BottomNav navigation={navigation} currentScreen="Home" />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    navWrapper: {
        flex: 1,
        backgroundColor: '#000'
    },
    chip: {
        marginRight: 10,
        marginBottom: 10,
        backgroundColor: '#E5F1FD',
        color: '#40629C',
        borderRadius: 20,
        padding: 5,
    },

    container: {
        flex: 1,
        backgroundColor: '#fff',
    },

    scrollView: {
        paddingHorizontal: 10,
    },

    block: {
        borderWidth: 2,
        borderColor: '#007AFF',
        borderRadius: 20,

        backgroundColor: 'white',
        margin: normalize(4),

        marginTop: normalize(20),
        padding: normalize(4),
    },

    paragraph: {
        fontSize: normalize(19),
        color: 'black',
        fontFamily: 'Times New Roman',
    },

    paragraphSubtitle: {
        fontSize: normalize(14),
        fontWeight: 'bold',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        marginTop: 10,
        color: 'black',
    },

    title: {
        color: '#969696',
        fontSize: normalize(14),
        fontWeight: 'bold',
        textTransform: 'uppercase',
        fontFamily: 'Inter',
        marginBottom: normalize(10),
    },
    subtitle: {
        fontSize: normalize(14),
        color: 'black',
        fontFamily: 'Inter',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    searchInput: {
        flex: 1,
        color: '#0A0A0A',
        borderRadius: 18,
        marginRight: 10,
        paddingHorizontal: normalize(20),
        backgroundColor: '#f7f7f7',
        height: '100%'
    },

    date: {
        color: 'white',
        fontSize: 18,

        textAlign: 'center',
    },
    bigTitle: {
        color: 'white',
        fontSize: 40,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        textAlign: 'center',
    },
    image: {
        width: '100%',
        height: 200,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
    },
    blockTitle: {
        fontSize: 14,
        color: 'black',
        fontWeight: '700',
        fontFamily: 'Inter',
        textTransform: 'uppercase',
        lineHeight: 17
    }
});
