let originalMessage = "";
let originalDigest = "";
let algorithm = "";

function generateDigest(){

originalMessage = document.getElementById("message").value;
algorithm = document.getElementById("algorithm").value;

if(originalMessage === ""){
alert("Enter message first");
return;
}

switch(algorithm){

case "MD5":
originalDigest = CryptoJS.MD5(originalMessage).toString();
break;

case "SHA1":
originalDigest = CryptoJS.SHA1(originalMessage).toString();
break;

}

document.getElementById("digest").innerText = originalDigest;

}


function verify(message, digest){

let newDigest = "";

switch(algorithm){

case "MD5":
newDigest = CryptoJS.MD5(message).toString();
break;

case "SHA1":
newDigest = CryptoJS.SHA1(message).toString();
break;

}

document.getElementById("receivedMsg").innerText = message;
document.getElementById("receivedDigest").innerText = digest;

if(newDigest === digest){

document.getElementById("result").innerText =
"SUCCESS: Message Integrity Verified";

document.getElementById("result").style.color="green";

}
else{

document.getElementById("result").innerText =
"FAILURE: Message Tampered";

document.getElementById("result").style.color="red";

}

}


function case1(){

if(originalMessage === ""){
alert("Generate digest first");
return;
}

let receivedMessage = originalMessage;
let receivedDigest = originalDigest;

verify(receivedMessage, receivedDigest);

}


function case2(){

let receivedMessage = originalMessage + " hacked";
let receivedDigest = originalDigest;

verify(receivedMessage, receivedDigest);

}


function case3(){

let receivedMessage = originalMessage;
let receivedDigest = "123456";

verify(receivedMessage, receivedDigest);

}