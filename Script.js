console.log("Hello")
let sbtn=document.getElementById("btn")
let nameErr=document.getElementById("errorName")
let emailErr=document.getElementById("errorEmail")
let psdErr=document.getElementById("errorPsd")
let ntick=document.querySelector(".ntick")
let etick=document.querySelector(".etick")
let ptick=document.querySelector(".ptick")
// This is submit button event listener
sbtn.addEventListener('click',(e)=>{
  e.preventDefault();
  
  if(nameValidation () && emailValidation() && psdValidation()){
    alert("Your form is filled");
    document.getElementById("flname").value=""
    document.getElementById("psd").value=""
    document.getElementById("email").value=""
    ntick.innerHTML=""
    etick.innerHTML=""
    ptick.innerHTML=""
  }
});

// This is name validation function
function nameValidation(){
 let name=document.getElementById("flname").value
  if(name.length==0){
    nameErr.innerText="Name is Required";
    ntick.innerHTML="&#10006";
    return false;
  }
  if(!name.match("^[A-Z][a-z]+(?: [A-Z][a-z]+)*$")){
  nameErr.innerText="Full Name with Capitalize each word" 
  ntick.innerHTML="&#10006"
  return false;   
  }
  nameErr.innerText=""
  ntick.innerHTML="&#10004"
  return true;
}

// This is email validation function  
 
function emailValidation(){
  let email=document.getElementById("email").value
  if(email.length==0){
    emailErr.innerText="email is Required";
    etick.innerHTML="&#10006";
    return false;
  }
  if(!email.match("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$")){
  emailErr.innerText="Enter valid email" 
  etick.innerHTML="&#10006"
  return false;   
  }
  emailErr.innerText=""
  etick.innerHTML="&#10004"
  return true;

}

// This is Password validation function  
 
function psdValidation(){
  let psd=document.getElementById("psd").value
  if(psd.length==0){
    psdErr.innerText="passwoed is Required";
    ptick.innerHTML="&#10006";
    return false;
  }
  if(!psd.match("(?=.*[@$!%*?&])")){
  psdErr.innerText="strong Password using at least 1 specail charater" 
  ptick.innerHTML="&#10006"
  return false;   
  }
  psdErr.innerText=""
  ptick.innerHTML="&#10004"
  return true;

} 

