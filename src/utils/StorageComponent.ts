import AsyncStorage from '@react-native-async-storage/async-storage';

export const StorageComponent = {
  set: async (key: string, value: any) => {
    if (typeof value === 'object') {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } else if (typeof value !== 'string') {
      await AsyncStorage.setItem(key, `${value}`);
    } else {
      await AsyncStorage.setItem(key, value);
    }
  },

  get: async (key: string) => {
    const value = await AsyncStorage.getItem(key);
    if (value) {
      try {
        return JSON.parse(value);
      } catch (error) {
        return value;
      }
    } else {
      return null;
    }
  },

  delete: async (key: string) => {
    await AsyncStorage.removeItem(key);
  },
};
