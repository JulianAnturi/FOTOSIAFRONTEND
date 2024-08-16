
import { SECRET } from "./links"
import AES from 'crypto-js/aes'
import Utf8 from 'crypto-js/enc-utf8';

/**
 * 
 * @param {*} message aquí va el dato que se quiere encriptar 
 */
export  const EncryptData = (message) =>{
    return AES.encrypt(message, SECRET ).toString()}

export const DecryptData= (data) =>{let info = AES.decrypt(data, SECRET); return info.toString(Utf8)}

export const DecryptUser = () => {
    if (typeof window !== 'undefined') {
      // Esto asegura que localStorage solo se acceda en el cliente
      let item = localStorage.getItem('user');
      return JSON.parse(DecryptData(item));
    } else {
      // Aquí puedes manejar el caso cuando se ejecuta en el servidor (opcional)
      return null;
    }
  };
  