import axios from "axios";


const Axios = axios.create({
    baseURL: process.env.URL_BASE
})

export default Axios;