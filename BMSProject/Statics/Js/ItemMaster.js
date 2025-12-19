$(document).ready(function(){

$('.clsItem').hide();
   TokenNo = getParameterByName("TokenNo");
   console.log(TokenNo)
      var User = localStorage.getItem("User_Name");
var UserToken = localStorage.getItem("User_Token");
var Company_Name = localStorage.getItem("Company_Name");
var Branch_Name =  localStorage.getItem("Branch_Name");
 $("#lblUserName").text(User);
 $("#lblToken").text(UserToken);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);
   if(TokenNo == '' || TokenNo == 'undefined' ){
    var Count = $('#Tbody > tr').length;
   }
   else{
    $('#btnSave').html('<i class="fa fa-save"></i> Update');
    $('#btnExit').css('margin-left', '22px');
    $('#btnDelete').css('margin-left', '7px');
    GetItemDtls(TokenNo);
   }
   if(Count == 0){
    cloneRow(Count);
   }
});

$(document).on("click",".btnAdd",function(){

    $('.clsItem').show();

    RowsBlock(1);
});

$(document).on("click","#Cancel",function(){

    $('.clsItem').hide();

    RowsBlock(2);
});

function RowsBlock(DataNum){

if(DataNum == 1){
    $(".Block").prop('disabled',true);
}
else{
    $(".Block").prop('disabled',false);
}
};

$(document).on("click","#btnSave",function(){

     var Item_Name = $("#idItemName").val();
     var Item_Qty = $("#idItemQty").val();
     var Item_Price = $("#idItemPrice").val();
     var Item_UOM = $("#idItemUOM").val();
     let CreatedBy = $("#lblUserName").text();
     let CompanyName = $("#lblCompanyName").text();
     let Branch = $("#lblBranch").text();
     let Item_GST = $("#idItemGST").val();
     let Token = $("#lblToken").text();
     console.log(CreatedBy);
     console.log(Token);
     if(Item_Name == ""){
       alert("Please Fill The Item Name")
     }
     else if(Item_Qty == ""){
       alert("Please Fill The Item Quantity");
     }
     else if(Item_UOM == ""){
       alert("Please Fill The Item UOM");
     }
     else if(Item_Price == ""){
       alert("Please Fill The Item Price");
     }
     else{
     let items = [];

     items.push("Item_Name : "+Item_Name);
     items.push("Item_Qty : "+Item_Qty);
     items.push("Item_Price : "+Item_Price);
     items.push("Item_UOM : "+Item_UOM);
     items.push("Item_GST : "+Item_GST);
     items.push("CompanyName : "+CompanyName);
     items.push("Branch : "+Branch);
     items.push("CreatedBy : "+CreatedBy);
     console.log(items);
     let JsonText = JSON.stringify(items);
     let result = AjaxPost("/BMSApp/SaveItem/", {"JsonText" : JsonText});
    if(result == "Data has been inserted successfully."){
      setTimeout(function() {SuccessAlert(result);}, 200);
     }
     else if(result == "Data has been modified successfully."){
      setTimeout(function() {SuccessAlert(result);}, 200);
     }
     else{
      setTimeout(function() {FailAlert();}, 200);
     }
     }
});



$(document).on("click","#btnDelete",function(){
  let Token = $("#idToken").val();
  let Mode = "Item";
  let items = [];
  items.push("SearchData : "+Token);
  items.push("Mode : "+Mode);
  let JsonText = JSON.stringify(items);

  let result  = AjaxPost("/BMSApp/DeleteData/", {"JsonText" : JsonText});
  console.log(result);
  if(result == "Drink Deleted."){
    setTimeout(function() {DeleteAlert(result);}, 200);
  }
  else{
    setTimeout(function(){EmptyAlert('Delete');},200);
  }
});

$(document).on('keyup focus', '#idItemUOM', function () {

    let SearchData = $("#idItemUOM").val();
    let Mode = "Item";
    let items = [];
    items.push("SearchData : "+SearchData);
    items.push("Mode : "+Mode);
    let JsonText = JSON.stringify(items);
    let Result = AjaxPost("/BMSApp/GetData/",{"JsonText" : JsonText});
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
      $('#idItemUOM').autocomplete({
        source: function (request, responce) {
           if(Array != ""){
            responce(Array);
           }
        },
        minLength: 0,
      }).bind('click', function () { $(this).autocomplete("search"); });
    }
});

$(document).on('blur', '#idItemUOM', function () {

    let SearchData = $("#idItemUOM").val();
    if(SearchData != ''){
     let Mode = "Check_ItemUOM";
     let items = [];
     items.push("SearchData : "+SearchData);
     items.push("Mode : "+Mode);
     let JsonText = JSON.stringify(items);
     let Result = AjaxPost("/BMSApp/DeleteData/",{"JsonText" : JsonText});
     if (Result != SearchData){
      $("#idItemUOM").val('');
     }
    }
});

$(document).on('keyup focus', '#idItemName', function () {

    let SearchData = $("#idItemName").val();
    let Mode = "Item_Name";
    let items = [];

    items.push("SearchData : "+SearchData);
    items.push("Mode : "+Mode);
    let JsonText = JSON.stringify(items);
    let Result = AjaxPost("/BMSApp/GetData/",{"JsonText" : JsonText});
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
      $('#idItemName').autocomplete({
        source: function (request, responce) {
           if(Array != ""){
            responce(Array);
           }
        },
        minLength: 0,
      }).bind('click', function () { $(this).autocomplete("search"); });
    }
});

function GetItemDtls(TokenNo){
   let CompanyName = $("#lblCompanyName").text();
   let Branch  = $("#lblBranch").text();
   let items = [];
   items.push("SearchData : "+TokenNo);
   items.push("CompanyName : "+CompanyName);
   items.push("Branch : "+Branch);
   //items.push("Mode :"+Mode);
   let JsonText = JSON.stringify(items);

   let result  = AjaxPost("/BMSApp/GetItemMaster/", {"JsonText" : JsonText});
   //let Count = (result.match(/{/g) || []).length;
   if(result){
      let Join_Dic = result.split('}{').join('}_{')
      let Split_Array = Join_Dic.split('_');
      let Array = [] ;
      for(var i=0; i < Split_Array.length; i++){
        Array.push(JSON.parse((Split_Array[i]).replace(/'/g,"\"")));
      }
      console.log(Array);
      var Obj = Array[0];
      $('#idToken').val(Obj.token);
      $('#idItemName').val(Obj.itemname);
      $('#idItemQty').val(Obj.itemquantity);
      $('#idItemUOM').val(Obj.itemuom);
      $('#idItemPrice').val(Obj.itemprice);
      $('#idItemGST').val(Obj.itemgst);
   }
};

function SuccessAlert(result){
var Item_Name = $("#idItemName").val();
swal({
  title: Item_Name + " Saved. " ,
  text: result,
  type: 'success',
  showConfirmButton:false
});
 setTimeout(function(){CloseSwal();},2500);
};

function DeleteAlert(result){
var Item_Name = $("#idItemName").val();
swal({
  title: Item_Name + " Deleted. " ,
  text: result,
  type: 'warning',
  showConfirmButton:false
});
 setTimeout(function(){CloseSwal();},2500);
};

function EmptyAlert(result){
//var Item_Name = $("#idItemName").val();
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
  window.location.href="/BMSApp/Item_MasterIndex";
};

function cloneRow(id) {

    var nid = parseInt(id) + 1;
    cloneThis = $('#MainRow_').clone();
    cloneThis.find('#Sl_No_').attr('id', 'Sl_No_' + nid);
    cloneThis.find('#Item_Name_').attr('id', 'Item_Name_' + nid);
    cloneThis.find('#Item_Qty_').attr('id', 'Item_Qty_' + nid);
    cloneThis.find('#Item_UOM_').attr('id', 'Item_UOM_' + nid);
    cloneThis.find('#ItemPrice_').attr('id', 'ItemPrice_' + nid);
    cloneThis.find('#Edit_').attr('id', 'Edit_' + nid).attr('value', '');
    cloneThis.find('#Delete_').attr('id', 'Delete_' + nid).attr('value', '');
    cloneThis.attr('id', 'MainRow_' + nid);
    cloneThis.appendTo('#Tbody');
}

$(document).on("click",'#Edit_1',function(){

  var ItemName = $("#Item_Name_1").val();
  if(ItemName != ""){
   var Mode = 'Item';

   let items = [];

   items.push("SearchData : "+ItemName);
   items.push("Mode : "+Mode);
   let JsonText = JSON.stringify(items);
   let result = AjaxPost("/BMSApp/AddSnackName/", {"JsonText" : JsonText});
   if(result == ItemName){
    alert(ItemName + " Added successfully...")
   }
   else{
     alert (result)
   }
  }
  else{
   alert("Enter Item Name")
  }

});

$(document).on("click","#btnExit",function(){
   window.location.href = "/BMSApp/Item_MasterIndex";
});

