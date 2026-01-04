// const calculatorDisplay = ()=>{
//     const buttons = document.querySelectorAll('.c');
//     buttons.forEach(btn => {
//         console.log(btn);
//         btn.addEventListener('click',()=>{
//             const btnText = btn.innerHTML;
//             const inputfield = document.getElementById('input-field');
//             if(inputfield.value.length < 9){
//                 inputfield.value += btnText;
//             }
//             else{
//                 alert('Error')
//                 inputfield.value = '';
//             }
//         })

//     });

//     // const inputfield = document.getElementById('input-field')
//     // const importText = inputfield.value;
//     // document.addEventListener('click',()=>{
        
//     // })
// }

// const equalBtn = document.getElementById('equal');
// const inputfield = document.getElementById('input-field');

// equalBtn.addEventListener('click', () => {
//     try {
        
//         inputfield.value = eval(inputfield.value);
//     } catch (err) {
//         alert("Invalid calculation!");
//         inputfield.value = '';
//     }
// });


// calculatorDisplay();


const buttons = document.querySelectorAll('.c');
const inputfield = document.getElementById('input-field');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const btnText = btn.innerText;

        if (btnText === "=") { 
            try {
                inputfield.value = eval(inputfield.value); 
            } catch {
                alert("Invalid calculation!");
                inputfield.value = '';
            }
        } else if (inputfield.value.length < 9) { 
            inputfield.value += btnText;
        } else {
            alert("Max 9 characters!");
        }
        if(btnText === 'D'){
        inputfield.value = '';
    }
    });
    
});
