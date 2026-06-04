function openDoor(){

    let random =
Math.floor(Math.random()*20)+1;

document.getElementById("message")
.innerHTML =

`
<img
src="images/pic${random}.jpg"
class="memory-photo">
`;
}