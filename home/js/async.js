import { get } from "./main.js";

let api = 'https://66e751e217055714e58c0033.mockapi.io/TableContent'


export async function getApi() {
    try {
        let {data} = await axios.get(api)
        console.log(data);
        get(data);
    } catch (error) {
        console.error(error);
    }
}

