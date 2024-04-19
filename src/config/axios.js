import axios from "axios";
import { API } from "./links";

const Axios = axios.create({
    baseURL:API 
})

export default Axios;