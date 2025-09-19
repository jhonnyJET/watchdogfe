import axios from "axios";

const LOCALHOST = "localhost"
const SERVER = "44.218.216.211";

const urlEnvs = {
    ["production"]:`http://${SERVER}:5000/`,
    ["staging"]:`http://${SERVER}:5000/`,
    ["development"]: `http://${LOCALHOST}:5000/`
};
const BaseApi = () => {
    const defaultOptions = {
        baseURL: urlEnvs[process.env.NODE_ENV],
    };
    let baseApiInstance = axios.create(defaultOptions);
    baseApiInstance.interceptors.request.use((config) => {
        const cred = getUser();
        config.headers.Authorization = cred ? `Bearer ${cred.api_token}`: null;
        return config;
    })

    return baseApiInstance;
}

export const getUser = () => {
    const cred = localStorage.getItem('cred');
    return cred ? JSON.parse(cred) : null;
}

export default BaseApi();