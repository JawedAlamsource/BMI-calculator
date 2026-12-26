const trio=document.querySelector('#red');
trio.addEventListener('click',()=>{
    const rika=document.getElementById('first');
    const weight=Number(rika.value);

    const term=document.getElementById('second');
    const height=Number(term.value);

    const result=weight/(height*height);
    const rom=document.getElementById("ted");
    rom.textContent="BMI is:"+result;
    if(result>18.5 && result<25.0){
        rom.textContent="BMI:"+result.toFixed(2)+"-normal weight";
    }
    else if(result<18.5){
        rom.textContent="BMI:"+result.toFixed(2)+"-Underweight";
    }
    else{
rom.textContent="BMI:"+result.toFixed(2)+"-Obesity";
    }
})