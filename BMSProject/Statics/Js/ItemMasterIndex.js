$(document).ready(function(){
   /*var Count = $('#Tbody > tr').length;


   if(Count == 0){
    cloneRow(Count);
   }
   else{
    console.log(2 + "TableRow");
   }*/
   GetItemMasterDtls("0");
});

function GetItemMasterDtls(SearchData){
   let CompanyName = $("#lblCompanyName").text();
   let Branch  = $("#lblBranch").text();
   let items = [];
   items.push("SearchData : "+SearchData);
   items.push("CompanyName : "+CompanyName);
   items.push("Branch : "+Branch);
   let JsonText = JSON.stringify(items);

   let result = AjaxPost("/BMSApp/GetItemMaster/", {"JsonText" : JsonText});
   console.log(result);
   if(result){
      let fillData = "";
      $('#tableItemMaster').show();
      $('#tableItemMaster').DataTable().destroy();
      $('#TbodyItemMaster').html('');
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
        fillData += "<td class='text-center'>" + obj.itemname + "</td>";
        fillData += "<td class='text-center'>" + obj.itemquantity + "</td>";
        fillData += "<td class='text-center'>" + obj.itemuom + "</td>";
        fillData += "<td class='text-center'>" + obj.itemprice + "</td></tr>";
   /*     fillData += "<td class='text-center'>" + obj.RequestFrom + "</td> ";*/
      });
     /* */
 /*     $.each(Result, function (index) {
        var Obj = Result[index];
        fillData += "<tr class='chck'></td><td class='text-center clsEdit'><img src='' style='width:20px;height:20px'/></td>";
        fillData += "<td class='text-center clsToken' style='display:none;'>" + obj.TransID + "</td>";
        fillData += "<td class='text-center'>" + obj.RequestFrom + "</td>";
      });*/
      $('#TbodyItemMaster').append(fillData);
      $('#tableItemMaster').DataTable({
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
};

$(document).on("click",".clsEdit",function(){

   let TokenNo = $(this).parent().find('.clsToken').text();
   window.location.href = '/BMSApp/Item_Master?TokenNo=' + TokenNo ;
});

$(document).on("click","#btnNew",function(){
   window.location.href = "/BMSApp/Item_Master";
});