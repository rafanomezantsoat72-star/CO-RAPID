const video = document.getElementById("video");
const countText = document.getElementById("count");

let count = 0;

navigator.mediaDevices.getUserMedia({
  video:true
})
.then((stream)=>{
  video.srcObject = stream;
})
.catch((err)=>{
  alert("Camera tsy mety : " + err);
});

function detectObject(){
  
  count++;

  countText.innerText = count;
}

video.addEventListener("click", detectObject);

function resetCount(){
  count = 0;
  countText.innerText = count;
}