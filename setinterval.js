let remainingTime = document.querySelector(`#remainingTime`);
let countdownInput = document.querySelector(`#countdown-input`);
let startbtn = document.querySelector(`#startBtn`)
let stopbtn = document.querySelector(`#stopBtn`)
let resetbtn = document.querySelector(`#resetBtn`)


let interval;
let counter;
let remaingSeconds = 0



startbtn.addEventListener(`click`,()=>{
    clearInterval(interval)
    counter = countdownInput.value 



    if (remaingSeconds !== 0) {
        counter = remaingSeconds;
        
    }

    interval = setInterval(() => {
        if (counter < 0) {
            clearInterval(interval)
            remainingTime.innerHTML = `tempo scaduto`
            
        } else{
            remainingTime.innerHTML = counter
            counter --
        }
        
    }, 1000);
})




stopbtn.addEventListener(`click`,()=>{
    clearInterval(interval)
    remaingSeconds = counter

})


resetbtn.addEventListener(`click`, ()=>{
    countdownInput.value = ``
    clearInterval(interval)
    remainingTime.innerHTML = ``

})