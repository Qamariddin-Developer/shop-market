import { get } from "./admin.js";

let api = 'https://66e751e217055714e58c0033.mockapi.io/TableContent'
let formEdit = document.querySelector('.formEdit')
let dialogEdit = document.querySelector('.dialogEdit')

 export async function getApi() {
    try {
        let {data} = await axios.get(api);
        get(data)
    } catch (error) {
        console.error(error);
    }
}

export async function deleteData(id) {
    try {
        await axios.delete(`${api}/${id}`)
        getApi();
    } catch (error) {
        console.error(error);
    }   
}

export async function editFunction(element){
    dialogEdit.showModal();
    formEdit['img'].value = element.image;
    formEdit['name'].value = element.name;
    formEdit['price'].value = element.price;
    formEdit['feature'].value = element.feature;

    formEdit.onsubmit = async (e) => {
        e.preventDefault();
        let data = {
            price: formEdit['price'].value,
            name: formEdit['name'].value,
            image: formEdit['img'].value,
            featured: element.feature,
            id: element.id
        }
        try {
            await axios.put(`${api}/${element.id}`, data)
            getApi();
        } catch (error) {
            console.error(error);
        }
        dialogEdit.close();
    }

}

let dialogAdd = document.querySelector('.dialogAdd');
let formAdd = document.querySelector('.formAdd');
let btnAdd = document.querySelector('.btnAdd');
let files=null
formAdd['img'].onchange = (e) => {
    let file = e.target.files[0];
    let reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
       files = reader.result;
       console.log(files);
   }
}

btnAdd.onclick = () => {
    dialogAdd.showModal();

    formAdd.onsubmit = async (e) => {
        let obj = {
            featured: formAdd['feature'].value,
            price: formAdd['price'].value,
            name: formAdd['name'].value,
            image:files,
        }
        e.preventDefault();
        try {
            await axios.post(api, obj)
            getApi();
        } catch (error) {
            console.error(error);
    }
    dialogAdd.close();
  }
}








