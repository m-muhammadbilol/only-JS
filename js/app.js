const elBody = document.getElementById("body")
const sendanDiv = document.createElement("div")
const sendanH2 = document.createElement("h2")
const sendanP = document.createElement("p")
const sendanHref = document.createElement("a")
// const sedanImg =  document.createElement("img")
// sedanImg.src = "./img/sedan.svg"
elBody.append(sendanDiv)
sendanDiv.append(sendanH2)
sendanDiv.append(sendanP)
sendanDiv.append(sendanHref)
elBody.style.cssText = `
    display:flex;
    margin: 180px;
    font-family:sans-serif;
    margin-left: 300px;
`

sendanDiv.style.cssText = `
background-color: #E28625;
width:307px;
height:500px;
border-top-left-radius:12px;
border-bottom-left-radius:12px;
display:flex;
flex-direction: column;
justify-content:center;
text-align: start;
`
sendanH2.textContent="Sedans"
sendanH2.style.cssText = `
    color:white ;
    font-size:40px;
    font-weight:700;
    margin-left:48px;
    margin-right:48px;
`
sendanP.textContent = "Choose a sedan for its  affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip."
sendanP.style.cssText = `
    width: 212px;
    line-height: 25px;
    font-size:15px;
    color: white;
    font-weight:400;
    margin-right:48px;
    margin-left:48px;
    padding-bottom:50px;
`
sendanHref.textContent = "Lear More"
sendanHref.style.cssText = `
    background-color: white;
    color:#E28625;
    padding-top:16px;
    padding-bottom:16px;
    padding-left:8px;
    padding-right:8px;
    border-radius:22px;
    margin-top:60px;
    margin-right:48px;
    margin-left:48px;
    display:flex;
    justify-content:center;
`
const suvsH2 = document.createElement("h2")
const suvsP = document.createElement("p")
const suvsHref = document.createElement("a")
const suvsDiv = document.createElement("div")

elBody.append(suvsDiv)
suvsDiv.append(suvsH2)
suvsDiv.append(suvsP)
suvsDiv.append(suvsHref)
suvsDiv.style.cssText = `
background-color: #006971;
width:307px;
height:500px;
display:flex;
flex-direction: column;
justify-content:center;
text-align: start;
`
suvsH2.textContent="SUVs"
suvsH2.style.cssText = `
    color:white ;
    font-size:40px;
    font-weight:700;
    margin-left:48px;
    margin-right:48px;
`
suvsP.textContent = "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures."
suvsP.style.cssText = `
    width: 212px;
    line-height: 25px;
    font-size:15px;
    color: white;
    font-weight:400;
    margin-right:48px;
    margin-left:48px;
    padding-bottom:50px;
`
suvsHref.textContent = "Lear More"
suvsHref.style.cssText = `
    background-color: white;
    color: #006971;
    padding-top:16px;
    padding-bottom:16px;
    padding-left:8px;
    padding-right:8px;
    border-radius:22px;
    margin-top:60px;
    margin-right:48px;
    margin-left:48px;
    display:flex;
    justify-content:center;
`
const luxuryH2 = document.createElement("h2")
const luxuryP = document.createElement("p")
const luxuryHref = document.createElement("a")
const luxuryDiv = document.createElement("div")

elBody.append(luxuryDiv)
luxuryDiv.append(luxuryH2)
luxuryDiv.append(luxuryP)
luxuryDiv.append(luxuryHref)


luxuryDiv.style.cssText = `
background-color: #004140;
width:307px;
height:500px;
border-top-right-radius:12px;
border-bottom-right-radius:12px;
display:flex;
flex-direction: column;
justify-content:center;
text-align: start;
`
luxuryH2.textContent="Luxury"
luxuryH2.style.cssText = `
    color:white ;
    font-size:40px;
    font-weight:700;
    margin-left:48px;
    margin-right:48px;
`
luxuryP.textContent = "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style. "
luxuryP.style.cssText = `
    width: 212px;
    line-height: 25px;
    font-size:15px;
    color: white;
    font-weight:400;
    margin-right:48px;
    margin-left:48px;
    padding-bottom:50px;
`
luxuryHref.textContent = "Lear More"
luxuryHref.style.cssText = `
    background-color: white;
    color: #004140;
    padding-top:16px;
    padding-bottom:16px;
    padding-left:8px;
    padding-right:8px;
    border-radius:22px;
    margin-top:60px;
    margin-right:48px;
    margin-left:48px;
    display:flex;
    justify-content:center;
`