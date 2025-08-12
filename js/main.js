// function get and display prayer time
async function getPrayersTime(city) {
    document.getElementById("loader").style.display = "flex"
    let response = await axios.get(`https://api.aladhan.com/v1/timingsByCity?country=EG&city=${city}`)
    let finalResponse = response.data.data;
    // console.log(finalResponse.date);
    const timings = finalResponse.timings
    console.log(timings)
    document.getElementById("fajr-time").innerHTML = formatTo12Hour(timings.Fajr);
    document.getElementById("shrook-time").innerHTML = formatTo12Hour(timings.Sunrise);
    document.getElementById("duhr-time").innerHTML = formatTo12Hour(timings.Dhuhr);
    document.getElementById("asr-time").innerHTML = formatTo12Hour(timings.Asr);
    document.getElementById("magrab-time").innerHTML = formatTo12Hour(timings.Maghrib);
    document.getElementById("isha-time").innerHTML = formatTo12Hour(timings.Isha);
    document.querySelector(".day").innerHTML = finalResponse.date.hijri.weekday.ar;
    document.querySelector(".date").innerHTML = finalResponse.date.readable;
    document.getElementById("loader").style.display = "none"
}


//function formate time from 24 to 12
function formatTo12Hour(time24) {
    let [hour, minute] = time24.split(":").map(Number);
    let ampm = hour >= 12 ? "م" : "ص";
    hour = hour % 12 || 12; 
    return `${hour}:${minute.toString().padStart(2, '0')} ${ampm}`;
}

//function get prayer times by city
getPrayersTime(document.getElementById("select-city").value);
document.getElementById("select-city").addEventListener("change", function () {
    getPrayersTime(this.value)
    document.querySelector(".times .city").innerHTML = this.options[this.selectedIndex].text;
})

// function display current timee
async function currentTime() {
    let response = await axios.get("https://timeapi.io/api/time/current/ip?ipAddress=41.91.255.255")
    let finalResponse = response.data
    document.querySelector(".current-time").innerHTML = formatTo12Hour(finalResponse.time) 
}

//function update current time by 60 second
currentTime()
setInterval(function () {
    currentTime()
}, 60000)