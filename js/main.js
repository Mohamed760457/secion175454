// //مراحل التحزين

// // 1- the first technique

// function getApi() {
//     var xhttp = new XMLHttpRequest();
//     xhttp.onreadystatechange = function () {
//         if (this.readyState == 4 && this.status == 200) {
//             var result = this.responseText;
//             var data = JSON.parse(result); //String to JSON ==> mean Array of Object

//             
//                 }
//             };

//     xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true); // true , As Asynchronouns
//     xhttp.send();
// }

// //  2- the second technique  ==> fetch then
// // function getApi(){
// //     fetch('https://jsonplaceholder.typicode.com/photos')
// //     .then( function(element){
// //         return element.json()
// //     })
// //     .then (function(data){
// //         console.log(data);
// //     })
// // }

// // 3- the third technique
// // async function getApi(){

// //     var element =await fetch('https://jsonplaceholder.typicode.com/photos');

// //     var mohamed =await element.json();

// //     console.log(data);

// // }


// js/main.js
function getApi() {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            var result = this.responseText;
            var mohamed = JSON.parse(result);
            var myText = "";

            for (var i = 0; i < mohamed.length; i++) {
                var cartoona = `
                <div class="col-md-4 text-center">
                    <img src="${mohamed[i].url}">
                    <h5>${mohamed[i].title}</h5>
                    <h6>${mohamed[i].id}</h6>
                </div>
                `;
                myText += cartoona;
            }

            document.querySelector(".test").innerHTML = myText;
        }
    };
    xhttp.open(
        "GET",
        "https://jsonplaceholder.typicode.com/photos?_limit=6",
        true
    );
    xhttp.send();
}

getApi();
