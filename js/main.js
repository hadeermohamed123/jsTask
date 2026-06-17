
function getUserData(){
  var user = document.getElementById("user").value; 
  var email = document.getElementById("email").value; 
  var pass = document.getElementById("pass").value; 
  var confirm = document.getElementById("confirm").value; 
  var result = document.getElementById("result"); 
   
  result.setAttribute("class","Alertmessage")
  
  if( user== "" && email== "" && pass== "" && confirm== ""){
    result.innerHTML= "Please Enter All Data !";
    return false;
  }else if(user.length <5 || user.length >15){
    result.innerHTML="Enter  from 5 to 15 character";
    return false;
  }else if(email.indexOf("@",3) ==-1 || email.indexOf(".com") ==-1){
    result.innerHTML="Enter vaild Email";
    return false;
  }else if(pass.length<8){
    result.innerHTML="week password";
    return false;
  }else if(pass !=confirm){
    result.innerHTML="Enter matched password";
    return false;
  }

}