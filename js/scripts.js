function totalBoxesInDocument(){
    const totalBoxes = document.querySelectorAll('#items input[type="checkbox"]').length;
    return totalBoxes;
}
function depravityBoxesInDocument(){
    const depravityBoxes = document.querySelectorAll('#depravity input[type="checkbox"]').length;
    return depravityBoxes;
}
function drugsBoxesInDocument(){
    const drugsBoxes = document.querySelectorAll('#drugs input[type="checkbox"]').length;
    return drugsBoxes;
}
function crimeBoxesInDocument(){
    const crimeBoxes = document.querySelectorAll('#crime input[type="checkbox"]').length;
    return crimeBoxes;
}

function depravityScore(){
    let container = document.getElementById('depravity');
    let checkedInContainer = container.querySelectorAll('input[type="checkbox"]:checked').length;
    return checkedInContainer;
}
function depravityButton(){
    let text = document.getElementById('depravity-score');
    let score = Math.round(100.0-(depravityScore()/depravityBoxesInDocument())*100) + "%";
    text.textContent = score;
}

function drugsScore(){
    let container = document.getElementById('drugs');
    let checkedInContainer = container.querySelectorAll('input[type="checkbox"]:checked').length;
    return checkedInContainer;
}
function drugsButton(){
    let text = document.getElementById('drugs-score');
    let score = Math.round(100.0-(drugsScore()/drugsBoxesInDocument())*100) + "%";
    text.textContent = score;
}

function crimeScore(){
    let container = document.getElementById('crime');
    let checkedInContainer = container.querySelectorAll('input[type="checkbox"]:checked').length;
    return checkedInContainer;
}
function crimeButton(){
    let text = document.getElementById('crime-score');
    let score = Math.round(100.0-(crimeScore()/crimeBoxesInDocument())*100) + "%";
    text.textContent = score;
}

function totalScore(){
    let total = depravityScore() + drugsScore() + crimeScore();
    return total;
}
function totalButton(){
    let text = document.getElementById('total-score');
    let score = Math.round(100.0-(totalScore()/totalBoxesInDocument())*100) + "%";
    text.textContent = score;
}