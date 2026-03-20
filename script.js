const startBtn = document.querySelector('.startBtn')
const resetBtn = document.querySelector('.resetBtn')
const pauseBtn = document.querySelector('.pauseBtn')
const display = document.querySelector('.display')


let milisec = 0 ;
let sec = 0 ;
let min = 0 ;
let hrs = 0;
 


let intervalId = null;

startBtn.addEventListener('click',(e)=>{
    if (!intervalId) {
        intervalId = setInterval(()=>{
        milisec += 10
        display.innerHTML = `${hrs} : ${min} : ${sec} : ${milisec}`
        if (milisec >= 1000) {
            sec++
            milisec = 0
            if (sec >= 60) {
                min++
                sec = 0
                if (min >= 60) {
                    hrs++
                    min = 0
                }
            }
        } 
    },10)
    }
})
 
pauseBtn.addEventListener('click', (e)=>{
    clearInterval(intervalId)
    intervalId = null
})

resetBtn.addEventListener('click', (e)=>{
    clearInterval(intervalId)
    intervalId = null

    milisec = 0
    sec = 0
    min = 0
    hrs = 0
    display.innerHTML = `00 : 00 : 00 : 00`
})
