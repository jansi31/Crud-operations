
    function showform(){
    document.getElementById("addform").style.display="block";
}
function closeform(){
    document.getElementById("addform").style.display="none";
}
function load(){
    fetch('https://mocki.io/v1/6f1a65c6-ec3d-4a2e-bf9a-4f69e0e8db4b').then(response=>response.json).then(data=>{
    let table=document.getElementById("emptable");
    data.forEach(user => {
        let row=document.createElement("tr");
        row.textContent = `<td>$name</td>
        <td>$Age</td>
        <td>$Salary</td>
        <td>$button</td>`;
        table.appendChild(li);
      });
    
    })
    
}
