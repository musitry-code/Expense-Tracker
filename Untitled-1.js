// let transactionListitem=document.createElement("li");

// htbtn.addEventListener("click",function(){

   
// })




// const transactions=[
//     {
//         discription: "Breakfast",
//         amount: 150,
//         type:"expense"

//     },
//     {
//         discription: "Salary",
//         amount: 5000,
//         type:"income"
//     },
//     {
//         discription: "Lunch",
//         amount: 200,
//         type:"expense"
//     }
// ,
// {
//     description: "salary",
//     amount: 500,
//     type:"income"

// }
// ]

// const newTransaction={
//     description: "Bakery",
//     amount: 500,
//     type:"expense"
// }
// const updatedTransaction=[
//     ...transactions, newTransaction
// ]
//  console.log(updatedTransaction);

// const {discription,amount,type} =transactions[0];
// // console.log(updatedTransaction);
// const income=transactions.filter(transaction=>{
//     return transaction.type==="income";
// })
// const totalIncome=income.reduce((total,transaction)=>{
// return total+transaction.amount;
// },0);
// // console.log(totalIncome);
// // let trans=transactions.filter(trans=>{
// //     return trans.type==="expense"
// // })
// // console.log(trans);
// let map= transactions.map(trans=>{
//     return trans.discription
// });
// // console.log(map);

// // console.log(transactions[0]);
// // console.log("amount: "+transactions[1].amount);
// // transactions.forEach(transaction=>{
// //     console.log(transaction.discription);
// // })
// const expenses= transactions.filter(transaction=>{
//     return transaction.type=="expense"
// })
// const discriptions= transactions.map(transactio=>{
//     return transactio.discription
// })
// // console.log(expenses);
// // console.log(discriptions);
// const numbers=[100,200,300]
// const total=numbers.reduce((sum,number)=>{

//         return sum+number},0);
// // console.log(total);