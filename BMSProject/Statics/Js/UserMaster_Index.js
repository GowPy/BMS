$(document).ready(function(){
   /*var Count = $('#Tbody > tr').length;
   debugger

   if(Count == 0){
    cloneRow(Count);
   }
   else{
    console.log(2 + "TableRow");
   }*/
   var User = localStorage.getItem("User_Name");
      var UserToken = localStorage.getItem("User_Token");
      var Company_Name = localStorage.getItem("Company_Name");
      var Branch_Name =  localStorage.getItem("Branch_Name");
 $("#lblUserName").text(User);
 $("#lblToken").text(UserToken);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);
   GetUserMasterDtls();
});

function GetUserMasterDtls(){
debugger
  let CompanyName = $("#lblCompanyName").text();
  let Branch = $("#lblBranch").text();
  let items = []
  items.push("UserName : "+"");
  items.push("Password : "+"");
  items.push("Mode : "+"GetData");
  items.push("CompanyName : "+CompanyName);
  items.push("Branch : "+Branch);
  let JsonText = JSON.stringify(items);
  let result = AjaxPost("/BMSApp/GetUserMaster/", {"JsonText" : JsonText});
  if(result){
      let fillData = "";
      $('#tableUserMaster').show();
      $('#tableUserMaster').DataTable().destroy();
      $('#TbodyUserMaster').html('');
      let Join_Dic = result.split('}{').join('}_{')
      let Split_Array = Join_Dic.split('_');
      let Array = [] ;
      for(var i=0; i < Split_Array.length; i++){
        Array.push(JSON.parse((Split_Array[i]).replace(/'/g,"\"")));
      }
      console.log(Array);
      $.each(Array, function (index) {
      var obj = Array[index];
        fillData += "<tr class='chck'><td class='text-center clsToken' style='display:none;'>" + obj.token + "</td>";
        fillData += "<td class='text-center clsEdit'><i class='fa fa-edit' style='font-size: 22px;'></></td>";
        fillData += "<td class='text-center'>" + parseInt(index+1) + "</td>";
        fillData += "<td class='text-center'>" + obj.username + "</td>";
        fillData += "<td class='text-center'>" + obj.password + "</td></tr>";

      });

      $('#TbodyUserMaster').append(fillData);
      $('#tableUserMaster').DataTable({
            retrieve: true,
            //"destroy": true,
            //info: false,
            //searching: false,
            "dom": 'Bfrtip',
            buttons: [
                            'copy', 'csv', 'excel', 'pdf', 'print'
                        ]
        });
   }
}

/*function GetUserMasterDtls(SearchData){
   if(SearchData == ""){
     SearchData = 1 ;
   }
   let items = [];
   items.push("SearchData : "+SearchData);
   let JsonText = JSON.stringify(items);
   debugger
   let result = AjaxPost("/BMSApp/GetUserMaster/", {"JsonText" : JsonText});
   console.log(result);
   if(result){
      let fillData = "";
      $('#tableUserMaster').show();
      $('#tableUserMaster').DataTable().fnDestroy();
      $('#TbodyUserMaster').html('');
 *//*     $.each(Result, function (index) {
        var Obj = Result[index];
        fillData += "<tr class='chck'></td><td class='text-center clsEdit'><img src='' style='width:20px;height:20px'/></td>";
        fillData += "<td class='text-center clsToken' style='display:none;'>" + obj.TransID + "</td>";
        fillData += "<td class='text-center'>" + obj.RequestFrom + "</td>";
      });*//*
      $('#TbodyUserMaster').append(fillData);
      $('#tableUserMaster').DataTable({
            retrieve: true,
            //"destroy": true,
            //info: false,
            //searching: false,
            "dom": 'Bfrtip',
            buttons: [
                            'copy', 'csv', 'excel', 'pdf', 'print'
                        ]
        });
   }
};*/

/*
function cloneRow(id) {
debugger
    var nid = parseInt(id) + 1;
    cloneThis = $('#MainRow_').clone();
    cloneThis.find('#Token_').attr('id', 'Token_' + nid);
    cloneThis.find('#Edit_').attr('id', 'Edit_' + nid).attr('value', '');
    cloneThis.find('#Sl_No_').attr('id', 'Sl_No_' + nid);
    cloneThis.find('#User_Name_').attr('id', 'User_Name_' + nid);
    cloneThis.find('#User_Qty_').attr('id', 'User_Qty_' + nid);
    cloneThis.find('#User_UOM_').attr('id', 'User_UOM_' + nid);
    cloneThis.find('#UserPrice_').attr('id', 'UserPrice_' + nid);
    cloneThis.attr('id', 'MainRow_' + nid);
    cloneThis.appendTo('#Tbody');
}
*/

$(document).on("click","#btnNew",function(){
   window.location.href = "/BMSApp/User_Master";
});