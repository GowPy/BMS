let idNum = "";
let Invoice = "";
$(document).ready(function(){
   var Count = $('#tbodyDr > tr').length;



  Invoice = getParameterByName("InvNo");
   if(Invoice != ""){
    GetInvoiceDtls(Invoice);
   }
   else if(Count == 0){
    cloneRow(Count);

   }
   else{
    console.log(2 + "TableRow");
   }
});

function GetInvoiceDtls(Invoice){
   let items = [];
   let InvoiceNo = Invoice;
   let CompName = $("#lblCompanyName").text();
   let Branch = $("#lblBranch").text();
   items.push("SearchData : "+InvoiceNo);
   items.push("CompanyName : "+CompName);
   items.push("Branch : "+Branch);
   items.push("Mode : "+"Invoice");
   let JsonText = JSON.stringify(items);

   let result = AjaxPost("/BMSApp/GetInvTable/", {"JsonText" : JsonText});
   if(result){
      let fillData = "";
      $('#tableInv').show();
      /*$('#tableInv').DataTable().destroy();*/
      $('#tbodyDr').html('');
      let Join_Dic = result.split('}{').join('}-{')
      let Split_Array = Join_Dic.split('-');
      let Array = [] ;
      for(var i=0; i < Split_Array.length; i++){
        Array.push(JSON.parse((Split_Array[i]).replace(/'/g,"\"")));
      }
      console.log(Array);
      $.each(Array, function (index) {
      var obj = Array[index];
        fillData += "<tr><td class='text-center'>" + parseInt(index+1) + "</td>";
        fillData += "<td class='text-center'>" + obj.productname  + "</td>";
        fillData += "<td class='text-center'>" + obj.productqty + "</td>";
        fillData += "<td class='text-center'>" + obj.productuom + "</td>";
        fillData += "<td class='text-center'>" + obj.productgst + "</td>";
        fillData += "<td class='text-center clsPrice' id='ProductPrice_"+ parseInt(index+1)+"'>" + obj.productprice + "</td>";
//        calcTtlPrc(obj.productprice);
        fillData += "<td class='text-center clsToken' style=''> <i class='fa fa-trash' style='font-size: 22px;'> </td></tr>"
   /*     fillData += "<td class='text-center'>" + obj.RequestFrom + "</td> ";*/
      });
     /* */
      $('#tbodyDr').append(fillData);
      calcTtlPrc();
      $('#tableInv').DataTable({
            retrieve: true,
            //"destroy": true,
            //info: false,
            //searching: false,
            "dom": 'Bfrtip',
            buttons: [
                             'excel', 'pdf', 'print'
                        ]
        });
   }
}


function calcTtlPrc(){
  let TableLength = $('#tbodyDr > tr').length;
  let Calc = 0;

  for(var j = 1;j<=TableLength;j++){
    Calc += parseInt($("#ProductPrice_"+j).text());
  }
  $("#totalQuantity").text(Calc);
}
/*$(document).on("click","#btnSave",function(){
     var Product_Name = $("#idProduct_Name").val();
     var Product_Qty = $("#idProduct_Qty").val();
     var Product_Price = $("#idProduct_Price").val();
     var Product_UOM = $("#idProduct_UOM").val();
     if(Product_Name == ""){
       alert("Please Fill The Product Name")
     }
     else if(Product_Qty == ""){
       alert("Please Fill The Product Quantity")
     }
     else if(Product_UOM == ""){
       alert("Please Fill The Product UOM");
     }
     else if(Product_Price == ""){
       alert("Please Fill The Product Price");
     }
     else{

     var items = [
                "PCS",
                "KGS",
                "LTR",
                "BOX",
                "CUPS"
            ];
     var jsonText = JSON.stringify(items);
     $.ajax({
             url:  'Save/' ,
             type:  'get',
	         dataType:  'json',
             data : {'jsonText' : jsonText},*//*{
              'Product_Name': Product_Name,
              'Product_Price': Product_Price,
              'Product_Qty': Product_Qty,
              'Product_UOM': Product_UOM,
             },*//*
             cache: false,
             contentType: false,
             success: function (response) {
               //var Obj = response[0];
               console.log(response.result);
               alert(response.result);
             }
     });
     }
});*/

$(document).on("blur",".clsRow",function(){

  let IDName = $('#tbodyDr > tr').length;
  let Prod_Name = $("#Product_Name_"+IDName).val();
  if(Prod_Name == "" || Prod_Name == null && Prod_Name != undefined){
   alert("Please fill the ProductName")
  }
  else{
   cloneRow(IDName)
  }
});




$(document).on('keyup focus',".clsProd_Name",function(){

    let CompanyName = $("#lblCompanyName").text();
    let Branch = $("#lblBranch").text();
    let SearchData = $(this).val();
    let items = [];
    items.push("SearchData : "+SearchData);
    items.push("CompanyName : "+CompanyName);
    items.push("Branch : "+Branch);
    let JsonText = JSON.stringify(items);

    let Result = AjaxPost("/BMSApp/GetProduct/",{"JsonText" : JsonText});
    let Join_Dic = Result.split('}{').join('}_{')
    let Split_Array = Join_Dic.split('_');
    let Array = [] ;
     for(var i=0; i < Split_Array.length; i++){
       var SplitVal = Split_Array[i].split("{");
       var SplitAgn = SplitVal[1].split("}");
       let Str = SplitAgn[0].split("'");
       Array.push((Str[1]));
     }
    console.log(Array);
    var Obj = Array[0];
    if(Result != ""){
     Ac();
    }
    function Ac(){
      $('.clsProd_Name').autocomplete({
        source: function (request, responce) {
           if(Array != ""){
            responce(Array);
           }
        },
        minLength: 0,
      }).bind('click', function () { $(this).autocomplete("search"); });
    }
});

$(document).on('blur',".clsProd_Name",function(){

    let CompanyName = $("#lblCompanyName").text();
    let Branch = $("#lblBranch").text();
    let SearchData = $(this).val();
    let items = [];
    items.push("SearchData : "+SearchData);
    items.push("CompanyName : "+CompanyName);
    items.push("Branch : "+Branch);
    let JsonText = JSON.stringify(items);
    let Result = AjaxPost("/BMSApp/GetProductt/",{"JsonText" : JsonText});
     let Join_Dic = Result.split('}{').join('}_{')
      let Split_Array = Join_Dic.split('_');
      let Array = [] ;
      for(var i=0; i < Split_Array.length; i++){
        Array.push(JSON.parse((Split_Array[i]).replace(/'/g,"\"")));
      }
      console.log(Array);
      var Obj = Array[0];
      var Length = this.id;
      var splitid = Length.split("_");
      $('#Product_Name_'+splitid[2]).val(Obj.drinkname);
      $('#Product_Qty_'+splitid[2]).val(Obj.drinkquantity);
      $('#Product_UOM_'+splitid[2]).val(Obj.drinkuom);
      $('#Product_GST_'+splitid[2]).val(Obj.drinkgst);
      $('#ProductPrice_'+splitid[2]).val(Obj.drinkprice);
       calculateTotalPrice();
      /*$('#idSnackGST').val(Obj.snackgst);*/
});

$(document).on("click",".btnDelete",function(){
 $(this).closest("tr").remove();

  let IDName = $('#tbodyDr > tr').length;
  for(var i=IDName; i < IDName; i++){
        cloneRow(i);
  }
  if(IDName==0){
    cloneRow(IDName);
  }
     calculateTotalPrice();
});

$(document).on("blur",".clsQty",function(){

   let IdVal = this.id;
   let IdSplit = IdVal.split("_");
   let ProdQty = $("#Product_Qty_"+IdSplit[2]).val();
   let ProdName = $("#Product_Name_"+IdSplit[2]).val();
   let Company = $("#lblCompanyName").text();
   let BranchName = $("#lblBranch").text();
   let items = [];
    items.push("SearchData : "+ProdName);
    items.push("CompanyName : "+Company);
    items.push("Branch : "+BranchName);
    let JsonText = JSON.stringify(items);
    let Result = AjaxPost("/BMSApp/GetProdPrice/",{"JsonText" : JsonText});
    let Join_Dic = Result.split('}{').join('}_{')
      let Split_Array = Join_Dic.split('_');
      let Array = [] ;
      for(var i=0; i < Split_Array.length; i++){
        Array.push(JSON.parse((Split_Array[i]).replace(/'/g,"\"")));
      }
       console.log(Array);
      var Obj = Array[0];
      if(ProdQty != ""){
       let Multiply = parseInt(ProdQty) * parseInt(Obj.drinkprice);
       $("#ProductPrice_"+IdSplit[2]).val(Multiply);
         calculateTotalPrice();
      }
});


function calculateTotalPrice(){


     let TableLength = $('#tbodyDr > tr').length;
     let NumberCalc = 0;
     for(var i = 1;i<=TableLength;i++){
       let Val_ue =  $("#Sl_No_"+i).val();
      /* if(Val_ue == undefined){
        Val_ue = "";
       }*/
       if(Val_ue == undefined){
        TableLength += 1;
       }
       if(Val_ue != "" && Val_ue != undefined){
        NumberCalc += parseInt($("#ProductPrice_"+i).val());
       }
     }
     $("#totalQuantity").text(NumberCalc);
    /*const table = document.getElementById('cloneThisRow');
    let totalQuantity = 0;

    // Start from index 1 to skip the header row (thead)
    for (let i = 1; i < table.rows.length - 1; i++) { // -1 to skip the footer row

      const row = table.rows[i];
      const quantityCell = row.cells[1]; // Quantity is in the second column (index 1)
      const quantity = parseFloat(quantityCell.textContent);

      if (!isNaN(quantity)) { // Check if it's a valid number
        totalQuantity += quantity;
      }
    }

    document.getElementById('totalQuantity').textContent = totalQuantity;*/
}

function cloneRow(id) {

    var nid = parseInt(id) + 1;
    cloneThis = $('#MainRow_').clone();
    cloneThis.find('#Sl_No_').attr('id', 'Sl_No_' + nid);

    cloneThis.find('#Product_Name_').attr('id', 'Product_Name_' + nid);
    cloneThis.find('#Product_Qty_').attr('id', 'Product_Qty_' + nid);
    cloneThis.find('#Product_UOM_').attr('id', 'Product_UOM_' + nid);
    cloneThis.find('#Product_GST_').attr('id', 'Product_GST_' + nid);
    cloneThis.find('#ProductPrice_').attr('id', 'ProductPrice_' + nid);
    cloneThis.find('#btnDelete_').attr('id', 'btnDelete_' + nid);
/*    cloneThis.find('#Edit_').attr('id', 'Edit_' + nid).attr('value', '');
    cloneThis.find('#Delete_').attr('id', 'Delete_' + nid).attr('value', '');*/
    cloneThis.attr('id', 'MainRow_' + nid);
    cloneThis.appendTo('#tbodyDr');
    Asign(nid);
}

function Asign(nid){
    let AssignVal = $('#Sl_No_'+nid).val(nid);
    console.log(AssignVal);
};

$(document).on("click","#btnSave",function(){

  /*let table = document.getElementById("tableInv");*/
    let table = $('#tbodyDr > tr').length;
/*  *//*let LenTab = $('#tbodyDr > tr').length;*/
   //let LenTab =table.rows().data().toArray();
   let ProName = $("#Product_Name_"+table).val();
   let ProName1 = $("#Product_Name_"+(table-1)).val();
   var CompanyName =$("#lblCompanyName").text();
   let SplitComp = CompanyName.split("", 3);
   let JoinComp = SplitComp.join("");
   InvName = ("INV_"+JoinComp+"_")
   let items = [];
   items.push("SearchData : "+InvName);
   let JsonText = JSON.stringify(items);
   let InvNo = "";
   if(ProName != ""){
     let result = AjaxPost("/BMSApp/GetInvNo/",{"JsonText" : JsonText});
     InvNo = result;
   }
   else if (ProName1 != ""){
     let result = AjaxPost("/BMSApp/GetInvNo/",{"JsonText" : JsonText});
     InvNo = result;
   }
  let rowsData = [];
  for(let i=1;i <= table;i++){
  //let row = table.rows[i];
  var Row =$("#Sl_No_"+i).val();
  if(Row == undefined){
   table = table+1
  }
  var ProductName =$("#Product_Name_"+i).val();
  var ProductQty =$("#Product_Qty_"+i).val();
  var ProductUOM =$("#Product_UOM_"+i).val();
  var ProductGST =$("#Product_GST_"+i).val();
  var ProductPrice =$("#ProductPrice_"+i).val();
  var CreatedBy =$("#lblUserName").text();
  var ModifiedBy =$("#lblUserName").text();
 /* var CompanyName =$("#lblCompanyName").text();*/
  var Branch =$("#lblBranch").text();

/*$("#lblUserName").text(User);
 $("#lblToken").text(UserToken);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);*/
  if(Row != "" && Row != undefined && ProductName != ""){
   rowsData.push ([
    "InvoiceNumber : "+InvNo,
    "ProductName : "+ProductName,
    "ProductQty : "+ProductQty,
    "ProductUOM : "+ProductUOM,
    "ProductGST : "+ProductGST,
    "ProductPrice : "+ProductPrice,
    "CreatedBy : "+CreatedBy,
    "ModifiedBy : "+ModifiedBy,
    "CompanyName : "+CompanyName,
    "Branch : "+Branch
   ])
  }
  else{

  }
  }
  if(rowsData.length != 0){
    let JsonText = JSON.stringify(rowsData);
    let Result = AjaxPost("/BMSApp/Save_Prod/",{"JsonText" : JsonText});
    if(Result != ""){
     setTimeout(function() {SuccessAlert(Result,InvNo);}, 200);
    }
  }
});

function SuccessAlert(result,InvNo){
var Snack_Name = $("#idSnackName").val();
swal({
  title: InvNo + " Saved. " ,
  text: result,
  type: 'success',
  showConfirmButton:false
});
 setTimeout(function(){CloseSwal();},2500);
};

function DeleteAlert(result){
var Snack_Name = $("#idSnackName").val();
swal({
  title: Snack_Name + " Deleted. " ,
  text: result,
  type: 'warning',
  showConfirmButton:false
});
 setTimeout(function(){CloseSwal();},2500);
};

function EmptyAlert(result){
//var Drink_Name = $("#idDrinkName").val();
swal({
  title: " No Data Found to " + result ,
  //text: result,
  type: 'warning',
  showConfirmButton:false
});
 setTimeout(function(){CloseSwal();},2500);
};


function FailAlert(){
 swal({
  title: 'Fail...',
  text: "Please Enter the data correctly...",
  type: 'error',
  showConfirmButton:false
 });
 setTimeout(function(){CloseSwal();},2500);
}

function CloseSwal(){
  swal.close();
  window.location.href="/BMSApp/T_BillIndex";
};


/*$(document).on('focus', '#idProduct_UOM', function () {

let Id = $(this).attr('id');
console.log(Id);
$("#idProduct_UOM").autocomplete(Dt, {
  matchContains: true,
  minChars: 0,
  formatItem: function(item)
    { return item.text; }
    }
  );
});*/

////Worked////
/*$(document).on('focus', '#idProduct_UOM', function () {
    let Id = $(this).attr('id');
    let Pro_UOM = $("#idProduct_UOM");
    $('#idProduct_UOM').autocomplete({
        source: function (request, response) {

            let SearchData = $('#' + Id).val();
          var list = [
                "One",
                "two",
                "Three",
                "Four",
            ];//AjaxPost('/TMS/TMSPartMaster/UOMAutoComplete', JSON.stringify({ SearchData: SearchData, Mode: "GetUOM" }))
            if (list != "") {
                response(list);
              *//*  console.log(result);*//*
            }
        },
        position: { my: "right top", at: "right bottom" },
        minLength: 1,
    }).bind('click', function () { $(this).autocomplete("search"); });
});*/

/*$(document).on('focus', '#idProduct_UOM', function () {
var items = [
                "PCS",
                "KGS",
                "LTR",
                "BOX",
                "CUPS"
            ];
$("#idProduct_UOM").autocomplete({
                // This function takes words list as a source.
                source: items
            });
});*/

$(document).on("click","#btnExit",function(){
  window.location.href = "/BMSApp/T_BillIndex";
});