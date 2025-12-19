$(document).ready(function(){
   /*var Count = $('#Tbody > tr').length;


   if(Count == 0){
    cloneRow(Count);
   }
   else{
    console.log(2 + "TableRow");
   }*/
   GetInvoiceDtls("0");
});

function GetInvoiceDtls(SearchData){
   let items = [];
   let CompName = $("#lblCompanyName").text();
   let Branch = $("#lblBranch").text();
   items.push("SearchData : "+SearchData);
   items.push("CompanyName : "+CompName);
   items.push("Branch : "+Branch);
   items.push("Mode : "+"InvTable");
   let JsonText = JSON.stringify(items);

   let result = AjaxPost("/BMSApp/GetInvTable/", {"JsonText" : JsonText});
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
        fillData += "<tr class='chck'><td class='text-center clsEdit'><i class='fa fa-edit' style='font-size: 22px;'></></td>";
        fillData += "<td class='text-center clsInvoice'>" + obj.invoicenumber + "</td>";
        fillData += "<td class='text-center'>" + obj.productname + "</td>";
        fillData += "<td class='text-center'>" + obj.total + "</td>";
        fillData += "<td class='text-center clsPdf' style=''> <i class='fa fa-file-pdf-o' style='font-size: 22px;'> </td></tr>"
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

$(document).on("click",".clsPdf",function(){

   let items = [];
  let InvoiceNo = $(this).parent().find('.clsInvoice').text();
  let CompName = $("#lblCompanyName").text();
  let Branch = $("#lblBranch").text();
  items.push("SearchData : "+InvoiceNo);
  items.push("CompanyName : "+CompName);
  items.push("Branch : "+Branch);
  items.push("Mode : "+"Invoice");
  let JsonText = JSON.stringify(items);

  let result = AjaxPost("/BMSApp/Open_Pdf/", {"JsonText" : JsonText});
});


$(document).on("click",".clsEdit",function(){


   let InvNo = $(this).parent().find('.clsInvoice').text();
   window.location.href = '/BMSApp/T_Bill?InvNo=' + InvNo ;
});

$(document).on("click","#btnNew",function(){
   window.location.href = "/BMSApp/T_Bill";
});