function showform(){
    document.getElementById("addform").style.display="block";
}
function closeform(){
    document.getElementById("addform").style.display="none";
}
function save(){
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let salary = document.getElementById("salary").value.trim();

    if(name && age && salary){
        let table = document.getElementById("tablebody");
        let row = document.createElement("tr");
        row.innerHTML += `
            <td>${name}</td>
            <td>${age}</td>
            <td>${salary}</td>
            <td>
                <button>Edit</button>
                <button>Delete</button>
            </td>`;
        table.appendChild(row);

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
        document.getElementById("salary").value = "";

        closeform();
    } else {
        alert("Please fill out all fields");
    }
}
