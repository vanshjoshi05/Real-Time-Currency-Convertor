const base_url= "https://api.currencyapi.com/v3/latest?apikey=cur_live_85lnjXLWdjGyAaWUhBk5eg7nCgZ8l3tfqqjYbpSD";
let dropdown=document.querySelectorAll(".select");
console.log(dropdown);
let msg=document.querySelector(".msg");
let btn =document.querySelector(".btn");
let fromCurr=document.querySelector(".from select");
let toCurr=document.querySelector(".to select");
      

for(let i of dropdown){
    for ( j in countryList){
        let option =document.createElement("option");
        option.innerText=j;
        option.value=j;
        i.append(option);
    if (i.name==="from"&&j==="USD"){
        option.selected="selected";
    }else if(i.name==="to"&&j==="INR"){
        option.selected="selected";

    }}
  
    i.addEventListener("change",(e)=>{
        flag(e.target);
    })
   
}
function flag(element){
    let councode=element.value;
    let countryName=countryList[councode];
    console.log(countryName);
    let newsrc=`https://flagsapi.com/${countryName}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    
    img.src=newsrc;

}
btn.addEventListener("click",async(e)=>{
    let amount=document.querySelector(".contain input");
    let amountVal=amount.value;
    if (amountVal===0||amountVal<1){
        amount.value=1;
        amountVal=1; }
    const URL =`https://api.currencyapi.com/v3/latest?apikey=cur_live_85lnjXLWdjGyAaWUhBk5eg7nCgZ8l3tfqqjYbpSD&base_currency=${fromCurr.value}`;
    let response=await fetch(URL);
    // console.log(response);
    let someData=await response.json();
    // console.log(someData);
    let exchangeRate=someData.data[toCurr.value].value;
    // console.log(exchangeRate);
    let result=amountVal*exchangeRate;
    msg.classList.remove("hide");
    msg.innerText=`amount value of ${amountVal,fromCurr.value} in ${toCurr.value}is ${result}`
    

})


  
