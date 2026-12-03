let transactionList=document.getElementById("transactionList");

let addbtn=document.getElementById("addbtn");

let form=document.getElementById("modal");

let cancel=document.getElementById("canclbtn");

let description=document.getElementById("description");

let amount=document.getElementById("amount");

let type=document.getElementById("type");

let date =document.getElementById("date");

let tform = document.getElementById("transactionForm");

// let savedTransaction=localStorage.getItem("transactions");

// let transactions=savedTransaction ? JSON.parse(savedTransaction ) : [];

const transactionsContainer=document.getElementById("transactions");



addbtn.addEventListener("click",()=>{

form.style.display="flex";

});

cancel.addEventListener("click",()=>{

form.style.display="none";

}
)




async function loadTransaction() {
        const response= await fetch("http://localhost:3000/api/transactions");
        const data = await response.json()
        data.forEach((transaction, index) => {
             // 1. Create the row
            const row = document.createElement("div");
            row.classList.add("subrow");

        // 2. Put the transaction data inside the row
            row.innerHTML = `
            <p>${index + 1}</p>
            <p>${transaction.description}</p>
            <p>${transaction.type}</p>
            <p>${transaction.amount} ETB</p>
            <p>${transaction.date}</p>
            <button class="deleteButton">Delete</button>
        `;

        // 3. Put the row inside transactionList
        transactionList.appendChild(row);
            
        });
    }

loadTransaction()






tform.addEventListener("submit", (event) => {
    event.preventDefault();
    
    form.style.display="none";
    let newTransaction={

        description:description.value,

        amount: Number(amount.value),

        type:type.value,
        
        date:date.value

    }
fetch("http://localhost:3000/api/transactions",{

    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body: JSON.stringify(newTransaction)
})
  
});





















 // transactions.push(newTransaction);
   

   
    // localStorage.setItem("transactions", JSON.stringify(transactions));
   
// transactions.forEach((transaction,index) => {
    


//  let row=document.createElement("div");


//     row.className="subrow";

//     row.innerHTML=`

//     <p>${index+1}</p>

//     <p> ${transaction.description}</p>

//     <p>${transaction.type}</p>
//     <p>${transaction.amount}</p>
//     <p>${transaction.date}</p>
//     <button class="delete-btn">Delete</button>
//     `
    
   
//     transactionsContainer.appendChild(row);
//     const deleteButton = row.querySelector(".delete-btn");
//     deleteButton.addEventListener("click", ()=>{

//         transactions.splice(index, 1);

//         row.remove()
        
//         console.log(transactions);
//     })
    