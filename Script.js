const Balance = document.getElementById("Balance")
const Income = document.getElementById("Income")
const Expanses = document.getElementById("Expanses")
const Addbtn = document.getElementById("add")
const DiscriptionInput = document.getElementById("description")
const AmountInput = document.getElementById("Amount")
const DateInput = document.getElementById("Date")
const CategoryInput = document.getElementById("Category")
const List = document.getElementById("List")
const monthFilter=document.getElementById("monthFilter")

let AllExpanses = []

let chart=null

try {
  const saved = localStorage.getItem("expanse")
  if (saved) {
    AllExpanses = JSON.parse(saved)
  }
} catch (error) {
  console.error("Invalid todos in localStorage, resetting...", error);
  localStorage.removeItem("expanse");
  AllExpanses = [];
}
Addbtn.addEventListener("click", addtansaction)

function addtansaction() {
  const Description = DiscriptionInput.value.trim()
  const Amount = Number(AmountInput.value)
  const CurrentDate = DateInput.value
  const Category = CategoryInput.value

  if (!Description || !Amount || !CurrentDate || !Category) {
    alert("Fill all fields");
    return;
  }

  const newExpanse = {
    id: Date.now(),
    amount: Amount,
    description: Description,
    date: CurrentDate,
    status: Category
  }
  AllExpanses.push(newExpanse)
  renderChart(AllExpanses)
  updateExpanses(AllExpanses)
  saveExpanses()
  renderExpanses(AllExpanses)
  
  DiscriptionInput.value = ""
  AmountInput.value = ""
  DateInput.value=""
}

monthFilter.addEventListener("change",filterByMonth)

function filterByMonth(){
  const selected=monthFilter.value
  if(selected==="all"){
    renderExpanses(AllExpanses)
    updateExpanses(AllExpanses)
    renderChart(AllExpanses)
    return
  }

  const filtered=AllExpanses.filter(item=>{
    const month=new Date(item.date).getMonth();
    return month===Number(selected)
  })
  renderExpanses(filtered)
  updateExpanses(filtered)
  renderChart(filtered)
}

const renderExpanses = (list) => {
  List.innerHTML = "";
  list.forEach(expanse => {
    const li = document.createElement("li")
    li.classList = `flex justify-between items-center bg-gray-200 p-2 pl-3 rounded-xl gap-2`
    li.innerHTML = `<div class="flex flex-col min-w-0">
              <span class="text-lg sm:text-2xl ${expanse.status === "Deposit" ? `text-green-600` : `text-red-600`} truncate">${expanse.description}-₹${expanse.amount}</span>
              <span class="text-gray-500 text-sm sm:text-base">${expanse.date}</span>
            </div>
            <button class="bg-red-500 rounded-3xl text-white px-3 sm:px-4 py-1 text-sm sm:text-base shrink-0" onclick="deleteExpanse(${expanse.id})">Remove</button>`
    List.appendChild(li)
  })
}
const updateExpanses = (list) => {
     const {income,expanse}=list.reduce(
     (acc,item)=>{
      if(item.status.toLowerCase()==="deposit"){
        acc.income+=item.amount;
      }
      else{
        acc.expanse+=item.amount
      }
      return acc
    },{income:0,expanse:0}
  )
  
  const balance = income - expanse
  Income.innerText = income
  Expanses.innerText = expanse
  Balance.innerText = balance
}
function deleteExpanse(id) {
  AllExpanses = AllExpanses.filter((expanse) => expanse.id !== id)
  saveExpanses()
  renderExpanses(AllExpanses)
  updateExpanses(AllExpanses)
  renderChart(AllExpanses)

}

function renderChart(list){
  let income=0;
  let expanse=0;

  list.forEach(item=>{
    if(item.status.toLowerCase() === "deposit"){
      income+=item.amount
    }else{
      expanse+=item.amount
    }
  })

  const canvas=document.getElementById("expenseChart");
  canvas.width = 120;
  canvas.height = 120;
   
  const ctx=canvas.getContext("2d")
  if(chart){
    chart.destroy();
  }

  chart=new Chart(ctx,{
    type:"doughnut",
    data:{
      labels:["Income","Expanse"],
      datasets:[
        {
        data:[income,expanse],
        backgroundColor:["#22c55e", "#ef4444"],
        borderWidth: 0
        }
      ],
    },
    options:{
      responsive:true,
      maintainAspectRatio: false,
      plugins:{
        legend:{
          position:"bottom",
        },
      },
       layout: {
    padding: 0
  }
    }
  })
}


const saveExpanses = () => {
  localStorage.setItem("expanse", JSON.stringify(AllExpanses))
}
renderExpanses(AllExpanses);
updateExpanses(AllExpanses);
renderChart(AllExpanses)