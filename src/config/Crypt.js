
import { SECRET } from "./links"
import AES from 'crypto-js/aes'
import Utf8 from 'crypto-js/enc-utf8';

/**
 * 
 * @param {*} message aquí va el dato que se quiere encriptar 
 */
export  const EncryptData = (message) =>{
    // console.log(SECRET);
    return AES.encrypt(message, SECRET ).toString()}

export const DecryptData= (data) =>{let info = AES.decrypt(data, SECRET); return info.toString(Utf8)}

export const DecryptUser =() =>{
    let item = localStorage.getItem('user');
    return  JSON.parse(DecryptData(item));
}