const contList = document.getElementById('ul-list'); 
const emailRandom = [];

function emailGen(){
  for(let i = 0; i < 10; i++){
    axios
      .get('https://flynn.boolean.careers/exercises/api/random/mail')
      .then(response => {
        emailRandom.push(response.data.response);
        contList.innerHTML += `<li>${response.data.response}</li>`;
      })
  }
}

emailGen();
