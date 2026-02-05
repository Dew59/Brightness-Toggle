let body = document.getElementById('body');
let contDiv = document.getElementById('cont');
let inpt = document.getElementById('inpt');
let btn = document.getElementById('btn');
let inptbtn = document.getElementById('inptbtn');
let image1 = '<img src="icon/R.png" alt="Dark" width="80px" height="80px">';
let image2 = '<img src="icon/brightness-icon-logo-design-for-art-free-vector-removebg-preview.png" alt="Brightness" width="80px" height="80px">';
contDiv.innerHTML = image1;

contDiv.addEventListener('click', change);
function change() {
    if (contDiv.innerHTML == image1) {
        contDiv.innerHTML = image2;
        body.style.backgroundColor = 'rgb(32, 31, 31)';
        body.style.color = 'aliceblue';
    } else {
        contDiv.innerHTML = image1;
        body.style.backgroundColor = 'white';
        body.style.color = 'black';
    }
};

btn.addEventListener('click', show);
function show() {
    let inptValue = inpt.value;
    body.style.color = inptValue;
};
