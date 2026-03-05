getCountries=async()=>{
    const url = "https://restcountries.com/v3.1/independent?status=true";
    const getData = await axios.get(url);
    console.log(getData.data[0]);
    document.getElementById("count").innerHTML= getData.data.length;

    // document.getElementById("country").innerHTML=
    // getData.data.map((country)=>`<li>${country.name.official}</li>`).join("")

    document.getElementById("country").innerHTML=
    getData.data.map((country,index)=>`
    <section>
            <h2 class="h5">${country.name.official}</h2>
            <img width= "120" src="${country.flags.png}" alt="">
    </section>`)
            .join("")
}
getCountries();