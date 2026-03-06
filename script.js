let counter = 0;

const counterDisplay = document.getElementById("counter");
const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");

// Add chai
addBtn.addEventListener("click", function(){
    counter++;
    counterDisplay.textContent = counter;
});

// Remove chai
removeBtn.addEventListener("click", function(){
    if(counter > 0){
        counter--;
        counterDisplay.textContent = counter;
    }
});