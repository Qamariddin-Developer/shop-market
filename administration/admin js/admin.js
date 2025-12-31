import {deleteData, editFunction, getApi } from './asynch.js'
let tbody = document.querySelector('.tbody')

export function get(data){
    tbody.innerHTML = ''
    //
    data.forEach((element) => {
        let tr = document.createElement('tr')
        let tdId = document.createElement('td')
        tdId.innerHTML = element.id;

        let tdName = document.createElement('td')
        tdName.innerHTML = element.name;
        
        let tdImg = document.createElement('td')
        let img = document.createElement('img')
        img.src = element.image
        img.classList.add('img')
        
        
        
        let tdPrice = document.createElement('td')
        tdPrice.innerHTML = element.price;
        
        let tdStatus = document.createElement('td')
        tdStatus.innerHTML = element.featured?'Sold':'In Stock';
        let tdBtn = document.createElement('td')
        
        let btnEd = document.createElement('button')
        btnEd.innerHTML = 'Edit'
        btnEd.classList.add('btnEd')
        
        btnEd.onclick = () => {
            editFunction(element)
        }
        
        let btnDel = document.createElement('button')
        btnDel.innerHTML = 'Delete'
        btnDel.classList.add('btnDel')
        
        btnDel.onclick = () => {
            deleteData(element.id)
        }
        
        tdBtn.append(btnEd, btnDel)
        
        tdImg.appendChild(img)
        tr.append(tdId, tdImg, tdName, tdPrice, tdStatus, tdBtn)
        tbody.appendChild(tr)
    })
}

let homeLink = document.querySelector('.homeLink')

homeLink.onclick = () => {
    window.location.href = 'http://127.0.0.1:5500/home/home.html'
}







getApi();







