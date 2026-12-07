


    
async function usData() {
    let response = await fetch('https://api.datausa.io/tesseract/members?cube=acs_yg_total_population_5&level=State')
    let data = await response.json()
    return data;
}

const data = await usData();
let store = []
data.members.forEach(element => {
    store.push(element)
});
let keyitem = [];


const filterData = store
.filter(iterm => iterm.key !== "");
console.log(filterData)