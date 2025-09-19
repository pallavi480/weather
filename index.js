let api_key = "0be5cefa77367d7fea0e9652c1cc9677";

let api = "https://api.openweathermap.org/data/2.5/weather";

let input = document.querySelector("input");

let main = document.querySelector("#main");


const getData = async () => {
    let cityname = input.value || "buldhana";
    let res = await fetch(`${api}?q=${cityname}&appid=${api_key}&units=metric`);
    let data = await res.json();
    display(data);
};


function display({ name, main: { temp } }) {
    
    main.innerHTML = `<h1>${name}</h1>
                     <h2>${temp} °C</h2>
                     <iframe
                     src="https://maps.google.com/maps?q=${name}&z=12&output=embed">
                     </iframe>
                    `;
}
