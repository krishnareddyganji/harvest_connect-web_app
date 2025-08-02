// FARMER FORM
const farmerForm = document.getElementById("farmerForm");
if (farmerForm) {
    farmerForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const farmer = {
            name: document.getElementById("fname").value,
            village: document.getElementById("village").value,
            crop: document.getElementById("crop").value,
            area: document.getElementById("area").value,
            contact: document.getElementById("contact").value
        };

        let farmers = JSON.parse(localStorage.getItem("farmers")) || [];
        farmers.push(farmer);
        localStorage.setItem("farmers", JSON.stringify(farmers));
        alert("Farmer registered successfully!");
        farmerForm.reset();
    });
}

// HARVESTER FORM
const harvesterForm = document.getElementById("harvesterForm");
if (harvesterForm) {
    harvesterForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const harvester = {
            name: document.getElementById("hname").value,
            machine: document.getElementById("machine").value,
            vnumber: document.getElementById("vnumber").value, 
            location: document.getElementById("location").value,
            dates: document.getElementById("dates").value,
            contact: document.getElementById("hcontact").value
        };
        

        let harvesters = JSON.parse(localStorage.getItem("harvesters")) || [];
        harvesters.push(harvester);
        localStorage.setItem("harvesters", JSON.stringify(harvesters));
        alert("Harvester registered successfully!");
        harvesterForm.reset();
    });
}

// LOAD FARMERS
const farmerTable = document.querySelector("#farmerTable tbody");
if (farmerTable) {
    const farmers = JSON.parse(localStorage.getItem("farmers")) || [];
    farmers.forEach(f => {
        const row = `<tr>
            <td>${f.name}</td>
            <td>${f.village}</td>
            <td>${f.crop}</td>
            <td>${f.area}</td>
            <td>${f.contact}</td>
        </tr>`;
        farmerTable.innerHTML += row;
    });
}

// LOAD HARVESTERS
const harvesterTable = document.querySelector("#harvesterTable tbody");
if (harvesterTable) {
    const harvesters = JSON.parse(localStorage.getItem("harvesters")) || [];
    harvesters.forEach(h => {
        const row = `<tr>
            <td>${h.name}</td>
            <td>${h.machine}</td>
            <td>${h.location}</td>
            <td>${h.dates}</td>
            <td>${h.contact}</td>
            <td>${h.vnumber}</td>

        </tr>`;
        harvesterTable.innerHTML += row;
    });
}
document.getElementById("harvesterForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const harvester = {
        name: document.getElementById("hname").value,
        machine: document.getElementById("machine").value,
        vnumber: document.getElementById("vnumber").value,
        location: document.getElementById("location").value,
        dates: document.getElementById("dates").value,
        contact: document.getElementById("hcontact").value
    };

    let harvesters = JSON.parse(localStorage.getItem("harvesters")) || [];
    harvesters.push(harvester);
    localStorage.setItem("harvesters", JSON.stringify(harvesters));

    alert("Harvester registered successfully!");
    this.reset();
});

