const colorPicker = document.getElementById('colorPicker');
const canvasColor = document.getElementById('canvaColor');
const canvas = document.getElementById('canva');
const fontPicker = document.getElementById('fontSize');
const textInput = document.getElementById('textInput');
const clearButton = document.getElementById('clearCanvas');
const downLoadButton = document.getElementById('saveButton');
const retrieveButton = document.getElementById('retrieveSign');

const cnxt = canvas.getContext('2d');
let isDrawing = false;
let lastX = 0;
let lastY = 0;

colorPicker.addEventListener('change', (e)=>{
  cnxt.strokeStyle = e.target.value;
  cnxt.fillStyle = e.target.value;
})

canvas.addEventListener('mousedown', (event)=>{
  isDrawing = true;
  lastX = event.offsetX;
  lastY = event.offsetY;
});

canvas.addEventListener('mousemove', (event)=>{
  if(!isDrawing) return;
  cnxt.beginPath();
  cnxt.moveTo(lastX, lastY);
  cnxt.lineTo(event.offsetX, event.offsetY);
  cnxt.stroke();
  [lastX, lastY] = [event.offsetX, event.offsetY];
})

canvas.addEventListener('mouseup', ()=>{
  isDrawing = false;
});

canvas.addEventListener('mouseout', ()=>{
  isDrawing = false;
});

canvasColor.addEventListener('change', (e)=>{
  cnxt.clearRect(0, 0, canvas.width, canvas.height);
  cnxt.fillStyle = e.target.value;
  cnxt.fillRect(0, 0, canvas.width, canvas.height);
});

fontPicker.addEventListener('change', (e)=>{
  cnxt.font = `${e.target.value}px Arial`;
});

clearButton.addEventListener('click', ()=>{
  cnxt.clearRect(0, 0, canvas.width, canvas.height);
});

downLoadButton.addEventListener('click', ()=>{
  const dataURL = canvas.toDataURL('image/png');
  const a = document.createElement('a');  
  a.href = dataURL;
  a.download = 'signature.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  //save to local storage
  localStorage.setItem('savedSignature', dataURL);
});

retrieveButton.addEventListener('click', ()=>{
  const dataURL = localStorage.getItem('savedSignature');
  if(dataURL){
    const img = new Image();
    img.onload = function(){
      cnxt.drawImage(img, 0, 0);
    }
    img.src = dataURL;
  }
});

textInput.addEventListener('input', (e)=>{
  cnxt.clearRect(0, 0, canvas.width, canvas.height);
  cnxt.fillStyle = canvasColor.value;
  cnxt.fillRect(0, 0, canvas.width, canvas.height);
  cnxt.fillStyle = colorPicker.value;
  cnxt.fillText(e.target.value, 50, 50);
});
