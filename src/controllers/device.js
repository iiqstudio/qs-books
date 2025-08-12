import messaging from '@react-native-firebase/messaging';

import AsyncStorage from '@react-native-async-storage/async-storage';

// const RNDeviceInfo = require('react-native-device-info');


class DeviceMethods {


    async getToken() {
        let token = await messaging().getToken();
        AsyncStorage.setItem('fcmToken', token);
        return token;
    }

    //   async getDevice(req, res) {
    //     const { id } = req.params;
    //     const device = await this.device.getDevice(id);
    //     res.json(device);
    //   }

    //   async getDevices(req, res) {
    //     const devices = await this.device.getDevices();
    //     res.json(devices);
    //   }

    //   async createDevice(req, res) {
    //     const { body } = req;
    //     const newDevice = await this.device.createDevice(body);
    //     res.json(newDevice);
    //   }

    //   async updateDevice(req, res) {
    //     const { id } = req.params;
    //     const { body } = req;
    //     const updatedDevice = await this.device.updateDevice(id, body);
    //     res.json(updatedDevice);
    //   }

    //   async deleteDevice(req, res) {
    //     const { id } = req.params;
    //     const deletedDevice = await this.device.deleteDevice(id);
    //     res.json(deletedDevice);
    //   }
}

export default new DeviceMethods();