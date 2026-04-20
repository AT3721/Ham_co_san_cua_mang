let listColor = ["Black", "Red", "Green", "Blue"];
let newList = [];
for (let i = 0; i < listColor.length; i++) {
    if (i !== listColor.length - 1) {
        newList += listColor[i] + ", ";
    }
    else {
        newList += listColor[i] + ".";
    }
}
console.log(newList);