import { get } from "./about.js";


let api = 'https://66e751e217055714e58c0033.mockapi.io/TableContent'
let main4_input1 = document.querySelector('.main4_input1');
let priceFilt = document.querySelector('.priceFilt');
let yourBag = document.querySelector('.yourBag');


export async function getApi() {
    try {
        let {data} = await axios.get(api)
        console.log(data);
        get(data);
    } catch (error) {
        console.error(error);
    }
}



main4_input1.oninput = async () => {
    try {
        let {data} = await axios.get(`${api}?name=${main4_input1.value}`);
        get(data);
    } catch (error) {
        console.error(error);
    }
}
    
let rangeValue = document.querySelector('.rangeValue');

priceFilt.onchange = async () => {
    rangeValue.innerHTML = priceFilt.value;
    try {
        let {data} = await axios.get(`${api}?price=${priceFilt.value}`);
        get(data);
    } catch (error) {
        console.error(error);
    }
}




