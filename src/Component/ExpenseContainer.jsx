import React, { useEffect } from 'react'
import Form from './Form.jsx'
import {useState} from 'react';
import {v4 as uid} from 'uuid';
import History from './History.jsx';
import BalanceContainer from './BalanceContainer.jsx';
function ExpenseContainer() {

  // const EXPENSE=[{
  //   id: uid(),
  //   title:"Food",
  //   amount:50
  // },
  // {
  //   id: uid(),
  //   title:"Travel",
  //   amount:100
  // }]

  const [expense,setExpense]=useState([]);

  async function addExpense(title,amount){
    const NewExpense = await fetch("https://expensebackend-1-wdn8.onrender.com/post",{
    method : "POST",
    headers : {"Content-Type":"application/json"},
    body : JSON.stringify({title,amount})
  })
  const data = await NewExpense.json()
  console.log(data)
  setExpense([...expense,data.expense])
  }

  // function addExpense(title,amount){
  //       setExpense([...expense,{id:uid(),title,amount}])
  // }


  // function deleteExpense(id){
  //   setExpense(expense.filter((item)=>item.id!=id))
  // }

async function getExpenses(){
  const response = await fetch('https://expensebackend-1-wdn8.onrender.com/get')
  const data = await response.json();
  console.log(data.expense)
  setExpense(data.expense)
}


useEffect(()=>{
  getExpenses();
},[])


  async function deleteExpense(id){
    await fetch(`https://expensebackend-1-wdn8.onrender.com/delete/${id}`,{
      method : "DELETE"
    })
    getExpenses();
  }

  return (
    <div className='expense-container'>
        <BalanceContainer expense={expense}/>
        <Form addExpense={addExpense}/>
        <History expense={expense}  deleteExpense={deleteExpense}/>
    </div>
  )
}

export default ExpenseContainer