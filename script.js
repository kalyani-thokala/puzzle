let tiles = [1,2,3,4,5,6,7,8,""];

const puzzle = document.getElementById("puzzle");

function renderPuzzle(){

    puzzle.innerHTML = "";

    tiles.forEach((tile,index)=>{

        const div = document.createElement("div");

        div.classList.add("tile");

        if(tile === ""){
            div.classList.add("empty");
        }else{
            div.textContent = tile;
            div.addEventListener("click",()=>moveTile(index));
        }

        puzzle.appendChild(div);

    });
}

function moveTile(index){

    const emptyIndex = tiles.indexOf("");

    const validMoves = [
        index - 1,
        index + 1,
        index - 3,
        index + 3
    ];

    if(validMoves.includes(emptyIndex)){

        [tiles[index],tiles[emptyIndex]] =
        [tiles[emptyIndex],tiles[index]];

        renderPuzzle();
        checkWin();
    }
}

function shuffle(){

    tiles.sort(()=>Math.random()-0.5);

    renderPuzzle();
}

function checkWin(){

    const win = [1,2,3,4,5,6,7,8,""];

    if(JSON.stringify(tiles) === JSON.stringify(win)){

        setTimeout(()=>{
            alert("You Won!");
        },100);
    }
}

renderPuzzle();