let displayEl = document.querySelector('#display');
let btnEl = document.querySelectorAll('button');
let operation = []

btnEl.forEach((btn, index)=>{
    btn.addEventListener('click', e=>{
        let valor1 = btn.innerText
        
        
          if(btn.innerHTML == 'CE'){
           
            displayEl.value = displayEl.value.slice(0, -1)
        }else if(valor1 === 'AC'){
            document.querySelector("#display").value = ''
        }else  if(valor1 === '='){
             try{
            displayEl.value = eval(displayEl.value)
            
        }catch{
            displayEl.value = 'Error'
        }
        }else if(displayEl.value.length <= 20){
             
            displayEl.value += valor1
        }     



        
    })
    
})


function eventosTeclado(){
    document.addEventListener('keyup', e=>{
           
              switch(e.key){
                case 'Backspace':
                    displayEl.value = displayEl.value.slice(0, -1)
                break;
                case 'Enter':
                   
                     displayEl.value = eval(displayEl.value)      
                    break;


                case '0':
                case '1':
                case '2':
                case '3':
                case '4':
                case '5':
                case '6':
                case '7':
                case '8':
                case '9':
               displayEl.value += e.key
                break;
              }
            })
}





eventosTeclado()