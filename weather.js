function showweather(){
    // console.log("called");
    let input=document.getElementById("input")
    // console.log(input.value);
    getWeather(input.value)
}
async function getWeather(city){
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'c764a25b3cmsh302f9a2261ffaa8p1922c2jsnfbe761b3bd1d',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com',
		'Content-Type': 'application/json'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	// console.log(result.main.temp);
    show(result.main.temp)
} catch (error) {
	console.error(error);
}
}

function show(data){
    let container=document.getElementById("container")
    container.innerHTML=`
    <h3>Current Weather: ${data}</h3>
    `

}

