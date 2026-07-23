let grid = document.querySelector("#grid")
function gridSquareMaker(number) {
    while(grid.firstChild){
        grid.removeChild(grid.lastChild)
    }
    for (i = 1; i <= number; i++) {
        let column = document.createElement("div")
        column.style.display = "flex";
        column.style.flex = "1";
        grid.appendChild(column);
        for (j = 1; j <= number; j++) {
            let square = document.createElement("div")
            square.style.flex = "1";
            square.style.borderStyle = "solid";
            square.style.display = "flex";
            column.appendChild(square)
            let squareCore = document.createElement("div")
            squareCore.style.flex = "1"
            let squareCoreOpacity = 0;
            square.appendChild(squareCore)
            squareCore.addEventListener("mouseover", function () {
                this.style.backgroundColor = `rgb(${rgbRandom()}, ${rgbRandom()}, ${rgbRandom()})`;
                if (squareCoreOpacity <= 1) {
                    this.style.opacity = squareCoreOpacity;
                    squareCoreOpacity = squareCoreOpacity + 0.1;
                    console.log(this.style.opacity)
                }
            })
        }

    };
}
gridSquareMaker(8)
function rgbRandom() {
    return Math.floor(Math.random() * 256)
}
let button = document.querySelector("button")
button.addEventListener("click", userQuery)
function userQuery(){
    let userValue= prompt("Select grid size!", 8)
    gridSquareMaker(userValue)
}