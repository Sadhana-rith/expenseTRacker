 let expenseList=[];
//  let expenseListInital=[{serialNo:0,ename:"income",total:totalIncome,totalbalance:totalIncome,eamount:totalIncome,remainbalance:totalIncome}];

/* ----------------------------------------------------------------- */
let expenseName=document.getElementById("expenseName");
let expenseAmount=document.getElementById("expenseAmount");

let balanceValue=document.getElementById("balanceValue");
let incomevalue=document.getElementById("incomevalue");
let expensevalue=document.getElementById("expensevalue");
let selectType_=document.getElementById("selectType");

let etype;
let incomeAmount;
let totalIncome=0;
let expense;
let totalExpense=0;
let balanceAmount;

let sno =expenseList.length ? expenseList[expenseList.length - 1].sno : 1;

expenseList=JSON.parse(localStorage.getItem("expenseList_"))||[];
 

document.getElementById("form_").addEventListener('submit',function(e){

e.preventDefault();
console.log("Button clicked");
  console.log("Seial No "+sno);
  etype= selectType_.value; 
  console.log("etype: "+etype);
  ename=expenseName.value;
 



  if(expenseName.value !== "" && expenseAmount.value !==0 )
   {
            //  expenseList=JSON.parse(localStorage.getItem("expenseList_"));
            if(etype=="income")
            {
            income=parseInt(expenseAmount.value);
              let tempincome= expenseList.length ? expenseList[expenseList.length - 1].totalIncome : 0;
            totalIncome=tempincome+income;
            //    income=income+tempincome; 
            totalExpense=expenseList.length ? expenseList[expenseList.length - 1].totalExpense : 0; 
                balanceAmount=totalIncome-totalExpense;
            }
            else
            {
                if((expenseList.length ? expenseList[expenseList.length - 1].balanceAmount:0)!==0)
                {
                    if((expenseAmount.value) <= (expenseList.length ? expenseList[expenseList.length - 1].balanceAmount : 0))
                    {
                    console.log("Expense ...... ");
                    expense=parseInt(expenseAmount.value);
                    income= expenseList.length ? expenseList[expenseList.length - 1].income : 0;
                    
                    totalIncome= expenseList.length ? expenseList[expenseList.length - 1].totalIncome : 0;
                    totalExpense=totalExpense+expense;
                    balanceAmount=totalIncome-totalExpense;
                    }
                    else
                    {
                    alert("You dont have sufficient fund ");
                    return; 
                    }
                }
                else
                {
                    alert("THere is No balance in your Accunt:Please add some MOney")
                }
            }
            incomevalue.innerHTML=totalIncome;
            expensevalue.innerHTML=totalExpense;
            balanceValue.innerHTML=totalIncome-totalExpense;

            expenseList.push({sno,etype,ename,income,totalIncome,expense,totalExpense,balanceAmount});
            console.log("Expense List : "+expenseList); 
            localStorage.setItem("expenseList_",JSON.stringify(expenseList));

            console.log("inserted ");
            expenseName.value="";
            expenseAmount.value="";
                sno++;

            viewTable();

 }
 else
 {
    alert("Plz enter the Expense/income Name nand Value");
   
 }

})

function viewHistory(){
let tempIncome=0;
let tempExpense=0;
    expenseList.map((item,index)=>{
        if(item.etype ==="income")
        {
            tempIncome=tempIncome+item.income;
        }
        else{
        tempExpense=tempExpense+item.expense;
        }
incomevalue.innerHTML=tempIncome;
expensevalue.innerHTML=tempExpense;
balanceValue.innerHTML=tempIncome-tempExpense;

    });

    
}

      function viewTable()
                {
                expenseList=JSON.parse(localStorage.getItem("expenseList_"))||[];

                document.getElementById("tbodyvalues").innerHTML=expenseList.map((item,index)=>{
            //  let serialNo,ename,balance=expenseList;
                console.log(" item "+item.sno +" =Name : "+item.ename+" .Amount :"+item.etype);     
                //  document.getElementById("balancevalue_").innerHTML=item.remainbalance;
     
                if(item.etype==="income")
                { 
                
                return   `<tr>
                                <td>${item.sno}</td>                
                                <td>${item.ename}</td>                                
                                <td>${item.income}</td>
                                <td> <i class="fa-solid fa-arrow-down" style="color: #28e802ff;"></i></td>
                                <td><button class="closebutton" onclick="removeitem(${index})"><i class="fa-solid fa-square-xmark"></i></button></td>
                            </tr>`
                  }
              else
              {
               return   `<tr>
                                <td>${item.sno}</td>                
                                <td>${item.ename}</td>
                                <td>${item.expense}</td>
                                <td><i class="fa-solid fa-arrow-up" style="color:#ed0713;"></i></td>
                                <td><button class="closebutton" onclick="removeitem(${index})"><i class="fa-solid fa-square-xmark"></i></button></td>
                            </tr>`
                
              }  
           
            }).join("");
                            

                        }

window.onload=function(){
     let sno=expenseList.length ? expenseList[expenseList.length - 1].serialNo : 0;;
    //  total=expenseList.length ? expenseList[expenseList.length - 1].total : 0;   
    //  document.getElementById("incomevalue").innerHTML=total;  
    viewTable();
   viewHistory();
}


function removeitem(index)
{
    alert("Item removed ----> "+expenseList[index].ename);
expenseList.splice(index,1);    
 localStorage.setItem("expenseList_",JSON.stringify(expenseList));
   


 
 viewTable();
   viewHistory();
}

