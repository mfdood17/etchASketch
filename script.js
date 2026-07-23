let grid = document.querySelector("#grid")
function gridSquareMaker(number) {
    for (i = 1; i <= number; i++) {
        let column = document.createElement("div")
        column.style.display = "flex";
        column.style.flex = "1";
        grid.appendChild(column);
        for (j = 1; j <= number; j++) {
            let square = document.createElement("div")
            square.style.flex="1"
            square.style.borderStyle="solid"
            column.appendChild(square)
            square.addEventListener("mouseover", )
        }

    };
}

gridSquareMaker(8)