let idNum = "";
let Invoice = "";
$(document).ready(function(){
debugger
   let CompName = $("#lblCompanyName").text();
   let Branch = $("#lblBranch").text();
   GetInvoiceDtls(0);
});

function GetInvoiceDtls(SearchData){
   let items = [];
   let CompName = $("#lblCompanyName").text();
   let Branch = $("#lblBranch").text();
   items.push("SearchData : "+SearchData);
   items.push("CompanyName : "+CompName);
   items.push("Branch : "+Branch);
   items.push("Mode : "+"");
   let JsonText = JSON.stringify(items);
debugger
   let result = AjaxPost("/BMSApp/GetInvReport/", {"JsonText" : JsonText});
   console.log(result);
   if(result){
      let fillData = "";
      $('#tableInvoice').show();
      $('#tableInvoice').DataTable().destroy();
      $('#TbodyInvoice').html('');
      let Join_Dic = result.split('}{').join('}-{')
      let Split_Array = Join_Dic.split('-');
      let Array = [] ;
      for(var i=0; i < Split_Array.length; i++){
        Array.push(JSON.parse((Split_Array[i]).replace(/'/g,"\"")));
      }
      console.log(Array);
      $.each(Array, function (index) {
      var obj = Array[index];
        fillData += "<tr class='chck'><td class='text-center'>" + parseInt(index+1) + "</td>";
        fillData += "<td class='text-center clsInvoice'>" + obj.invoicenumber + "</td>";
        fillData += "<td class='text-center'>" + obj.productname + "</td>";
        fillData += "<td class='text-center'>" + obj.qty + "</td>";
        fillData += "<td class='text-center clsPdf' style=''> " + obj.total + " </td></tr>"
   /*     fillData += "<td class='text-center'>" + obj.RequestFrom + "</td> ";*/
      });
     /* */
 /*     $.each(Result, function (index) {
        var Obj = Result[index];
        fillData += "<tr class='chck'></td><td class='text-center clsEdit'><img src='' style='width:20px;height:20px'/></td>";
        fillData += "<td class='text-center clsToken' style='display:none;'>" + obj.TransID + "</td>";
        fillData += "<td class='text-center'>" + obj.RequestFrom + "</td>";
      });*/
      $('#TbodyInvoice').append(fillData);
      $('#tableInvoice').DataTable({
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
};