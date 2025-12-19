$(document).ready(function(){
debugger
   TokenNo = getParameterByName("TokenNo");
   console.log(TokenNo);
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
    GetDrinkDtls(TokenNo);
   }
   if(Count == 0){
    cloneRow(Count);
   }
});

$(document).on("click","#btnSave",function(){
debugger
  let UserName = $("#idUserName").val();
  let Password = $("#idPassword").val();
  let AdminUserName = $("#lblUserName").text();
  let CompanyName = $("#lblCompanyName").text();
  let Branch = $("#lblBranch").text();
  let items = []
  items.push("UserName : "+UserName);
  items.push("Password : "+Password);
  items.push("AdminUserName : "+AdminUserName);
  items.push("CompanyName : "+CompanyName);
  items.push("Branch : "+Branch);
  let JsonText = JSON.stringify(items);
  let result = AjaxPost("/BMSApp/SaveUserDtls/", {"JsonText" : JsonText});
  alert(result)
});

$(document).on("click","#btnExit",function(){
  window.location.href = "/BMSApp/User_MasterIndex";
});
