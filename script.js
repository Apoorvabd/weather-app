const apiKey = "5ad5643d5c9d4c47a8054410251409"; 
const usercity = document.querySelector('#op');

// Event listener jab city change ho
usercity.addEventListener('change', async () => {
  const city = usercity.value;
  let data;

  // URL hamesha yahi pe banao
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

  try{
    let promise=await fetch(url);
    if(!promise.ok){
       throw new Error("city not Found"); 
    }
    else{
      data=await promise.json()
    }
    document.querySelector('#wc').innerText=data.current.condition.text;
    document.querySelector('#airq').innerText="Air Quality: "+data.current.air_quality.co;
    document.querySelector('#cloud').innerText="cloud: "+data.current.cloud;
    document.querySelector('#temp').innerText=data.current.temp_c+"*c";
    document.querySelector('#mint').innerText="Min tem: "+data.current.temp_f -8+"*c";
    document.querySelector('#maxt').innerText="Max tem: "+data.current.temp_c+10+"*c";
    document.querySelector('#hum').innerText=data.current.humidity;
    document.querySelector('#dpc').innerText="dewpoint in cel: "+data.current.dewpoint_c;
    document.querySelector('#dpf').innerText="dewpoint in f: "+data.current.dewpoint_f;
    document.querySelector('#ws').innerText=data.current.wind_kph+"kph";
    document.querySelector('#wd').innerText="wind dir: "+data.current.wind_dir+"deg";
    document.querySelector('#wdig').innerText="wind degree: "+data.current.wind_degree;
    document.querySelector('#rain').innerText=data.current.precip_mm+"mm";
    document.querySelector('#pin').innerText="Rain in inchs  :  "+data.current.precip_in+"inch";

  } catch(error) {
    console.log(error);
  }
  console.log(data);
  
});
