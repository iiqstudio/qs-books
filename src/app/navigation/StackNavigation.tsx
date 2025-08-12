import React, { useContext, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StyleSheet } from 'react-native';
import SplashScreen from '../scenes/Splash';
import BooksScreen from '../scenes/Books';
import StreamedChatScreen from '../scenes/Chat';
import InitScrollReaderScreen from '../scenes/InitScrollReader';
import OnboardingScreen from '../scenes/Onboarding';
import QuestionScreen from '../scenes/Question';
import ReaderScreen from '../scenes/Reader';
import Subscriptions from '../scenes/Subscriptions';
import TagsScreen from '../scenes/Tags';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainScreen } from '../components/screens.tsx/MainScreen';
import ByChristiansScreen from '../components/screens.tsx/ByChristiansScreen';
import IIQuestionsScreen from '../components/screens.tsx/IIQuestionsScreen';
import SingleBook from '../components/screens.tsx/SingleBook';
import SingleChapterPage from '../components/screens.tsx/SingleChapterPage';
import SplashNativeScreen from '../components/screens.tsx/SplashNativeScreen';
import TestScreen from '../components/screens.tsx/TestScreen';
import { AppContext } from '../context/AppProvider';
import Chat from '../components/screens.tsx/GiftedChat';
import ApiMethods from '../../services/ApiMethods';
import { StorageComponent } from '../../utils/StorageComponent';

const Stack = createNativeStackNavigator();

interface IdeviceInfoProps {
    deviceInfo: {
        device_id: string;
        src: string;
        os: string;
        os_version: string;
        language: any;
        appLang: any;
        appName: string;
        app_version: string;
        appBundleId: string;
        deviceBrand: string;
        deviceType: string;
        deviceModel: string;
        deviceIdentifier: string;
        deviceName: string;
        billingCurrency: string;
    }
}
const StackNavigator = ({ deviceInfo }: IdeviceInfoProps) => {
    const { setDeviceCurrentInfo }: any = useContext(AppContext);

    useEffect(() => {
        setDeviceCurrentInfo(deviceInfo);
    }, [deviceInfo]);

    ApiMethods()
        .login.then((response: { token: string }) => {
            // StorageComponent.set('sessionKey', response.token);
            // ToDo Убрать хардкодный token
            console.log('response in navigate:', JSON.stringify(response));
            StorageComponent.set('sessionKey', response.token);
        })
        .catch((err: any) => console.log('err login: ', err));

    return (
        <NavigationContainer style={styles.navContainer}>
            {/* IIQuestionsScreen */}
            {/* Home */}
            {/* TestScreen */}
            {/* ToastMessage */}
            <Stack.Navigator initialRouteName={'Home'}>
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Splash"
                    component={SplashScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="TestScreen"
                    component={TestScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="SplashNativeScreen"
                    component={SplashNativeScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Onboarding"
                    component={OnboardingScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="SingleChapterPage"
                    component={SingleChapterPage}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="SingleBook"
                    component={SingleBook}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Paywall"
                    component={Subscriptions}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Home"
                    component={MainScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Reader"
                    component={ReaderScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Chat"
                    component={Chat}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Tags"
                    component={TagsScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="Question"
                    component={QuestionScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="InitScrollReader"
                    component={InitScrollReaderScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="ByChristiansScreen"
                    component={ByChristiansScreen}
                />
                <Stack.Screen
                    options={{ headerShown: false, animation: 'none' }}
                    name="IIQuestionsScreen"
                    component={IIQuestionsScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default StackNavigator;

const styles = StyleSheet.create({
    navContainer: {
        flex: 1,
        width: '100%',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'red',
    },
})
