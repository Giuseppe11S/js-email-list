const contList = document.querySelectorAll('ul');
const emailRandom = [];
function emailGen(){

  for(let i = 0; i < 10; i++){
    axios.get('https://flynn.boolean.careers/exercises/api/random/mail')
    .then (response =>  {
      emailRandom.push(response.data.response);
      let completedList = '';
      completedList += `<li> ${emailRandom} </li>`;
      contList.innerHTML = completedList;

    });
    
  } 

}