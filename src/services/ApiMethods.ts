import {getDeviceData} from '../config/DeviceInfo';
import { useForm } from './API';

const ApiMethods = (data?: {} | undefined, method?: string | undefined) => {
  const expandedData = data || {};

  const login = useForm('login', {
    method: 'POST', // по дефолту ставим нужный метод, в соответсвии с апи
    data: {
      ...getDeviceData(), // заранее заготовленные данные для запроса, если такие есть
      ...expandedData, // дополняем данные при необходимости. expandedData - объект
    },
    noAuth: true, // передаем, если метод не требует авторизации
  });

  const getMessages = useForm('messages', {
    method: 'GET',
    data: {
      ...expandedData
    },
    noAuth: false
  })

  const sendMessage = useForm('message', {
    method: 'POST',
    data: {
      ...expandedData, 
    },
    noAuth: false
  })


  return {login, sendMessage, getMessages};
};

export default ApiMethods;
 