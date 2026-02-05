
const display = document.getElementById("resultDisplay");

const array = ["Demeke", "Misgie", "Aragaw", "Abe", "Zeme"];
let fiveLetter = array.filter(name => name.length >= 5);
fiveLetter.sort();

display.innerText = "የተመረጡ ስሞች: " + fiveLetter.join(", ");




const input = document.getElementById("nameInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("nameList");

// 2. ስሞቹን የምናስቀምጥበት ባዶ Array እንፈጥራለን
let students = [];

// 3. በተኑ ሲነካ የሚሰራ ፈንክሽን
btn.addEventListener("click", () => {
    
    let newName = input.value; // ተጠቃሚው የጻፈውን ይቀበላል

    if (newName !== "") {
        students.push(newName); // ወደ Array ይጨምረዋል
        
        // በገጹ ላይ እንዲታይ እናደርጋለን
        let listItem = document.createElement("li"); // አዲስ <li> ይፈጥራል
        listItem.innerText = newName;
        list.appendChild(listItem); // ወደ <ul> ውስጥ ይጨምረዋል

        input.value = ""; // ሳጥኑን ባዶ ያደርገዋል
    } else {
        alert("እባክህ ስም ጻፍ!");
    }
    
});
if (aver > 50) {
    display.innerText = "አማካኝ ውጤት: " + aver + " (በጣም ጥሩ!)";
    display.style.color = "green"; // ቀለሙን አረንጓዴ ያደርገዋል
} else {
    display.innerText = "አማካኝ ውጤት: " + aver + " (ዝቅተኛ ነው)";
    display.style.color = "red";
}