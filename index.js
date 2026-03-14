const fistNum = document.getElementById("a")
const secondNum = document.getElementById("b")

const result = document.getElementById("resultbx")

document.getElementById("add").addEventListener("click", function(){
    // e.preventDefault()
    const a = Number(fistNum.value)
    const b = Number(secondNum.value)

    const sum = a+b;
    result.textContent = sum
    // result.appendChild(sum)
});
document.getElementById("sub").addEventListener("click", function(){
    // e.preventDefault()
    const a = Number(fistNum.value)
    const b = Number(secondNum.value)

    const sub = a-b;
    result.textContent = sub
    
    
});
document.getElementById("mul").addEventListener("click", function(){
    // e.preventDefault()
    const a = Number(fistNum.value)
    const b = Number(secondNum.value)

    const mul = a*b;
    result.textContent = mul
    // result.appendChild(sum)
});
document.getElementById("div").addEventListener("click", function(){
    // e.preventDefault()
    const a = Number(fistNum.value)
    const b = Number(secondNum.value)

    const mul = a/b;
    result.textContent = mul
    // result.appendChild(sum)
});