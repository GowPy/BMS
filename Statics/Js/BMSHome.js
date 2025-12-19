let Tokn = getParameterByName("Token");
let UName = "";
let UserToken = "";
let Company_Name = "";
let Branch_Name = "";

if(Tokn != ""){
 localStorage.setItem("User_Token",getParameterByName("Token"));
 localStorage.setItem("User_Name",getParameterByName("UserName"));
/*localStorage.setItem("User_Token",getParameterByName("Token"));*/
 localStorage.setItem("Company_Name",getParameterByName("CompanyName"));
 localStorage.setItem("Branch_Name",getParameterByName("Branch"));
}
else{
UName = localStorage.getItem("User_Name");
UserToken = localStorage.getItem("User_Token");
Company_Name = localStorage.getItem("Company_Name");
Branch_Name =  localStorage.getItem("Branch_Name");
}
 $("#lblUserName").text(UName);
 $("#lblToken").text(UserToken);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);

/*
if(Tokn == "1"){
localStorage.setItem("User_Name",getParameterByName("UserName"));
*/
/*localStorage.setItem("User_Token",getParameterByName("Token"));*//*

localStorage.setItem("Company_Name",getParameterByName("CompanyName"));
localStorage.setItem("Branch_Name",getParameterByName("Branch"));
UName = localStorage.getItem("User_Name");
UserToken = localStorage.getItem("User_Token");
Company_Name = localStorage.getItem("Company_Name");
Branch_Name =  localStorage.getItem("Branch_Name");
}else if(UserToken != ""){
*/
/*localStorage.setItem("User_Name",getParameterByName("UserName"));
localStorage.setItem("User_Token",getParameterByName("Token"));
localStorage.setItem("Company_Name",getParameterByName("CompanyName"));
localStorage.setItem("Branch_Name",getParameterByName("Branch"));*//*

UName = localStorage.getItem("User_Name");
UserToken = localStorage.getItem("User_Token");
Company_Name = localStorage.getItem("Company_Name");
Branch_Name =  localStorage.getItem("Branch_Name");
 $("#lblUserName").text(UName);
 $("#lblToken").text(UserToken);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);
}
*/




$(document).ready(function(){

if(UName == "" || UName == null){

 UserName = getParameterByName("UserName");
 Token = getParameterByName("Token");
 CompanyName = getParameterByName("CompanyName");
 Branch = getParameterByName("Branch");
// localStorage.setItem("User_Name", UserName);
///* localStorage.setItem("User_Token", Token);*/
// localStorage.setItem("Company_Name",CompanyName);
// localStorage.setItem("Branch_Name",Branch);
/* localStorage.setItem("Company_Name", CompanyName);
 localStorage.setItem("Company_Name", getParameterByName("CompanyName"));
 localStorage.setItem("Branch_Name", getParameterByName("Branch"));
localStorage.setItem("Branch_Name", Branch);*/
 console.log(UName);
 console.log(UserToken);
/* $("#idUserName").text(UserName);
 $("#idToken").text(Token);*/
 $("#lblUserName").text(UserName);
 $("#lblToken").text(Token);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);
 }
 else if(UName != ""){
 $("#lblUserName").text(UName);
 $("#lblToken").text(UserToken);
 $("#lblCompanyName").text(Company_Name);
 $("#lblBranch").text(Branch_Name);
/* Fun();*/
 }
});
/*
function Fun(){

  Com = $("#lblCompanyName").text();
  Br = $("#lblBranch").text();
}*/

function FuncLogOut() {
  window.location.href = "/BMSApp/LogIn";
    };

$(function($) {
  $(function() {

   /* $('.nav-list > li').on('click', function (e) {
    e.preventDefault();
   $('.nav-list > li').removeClass('active');
   $(this).addClass('active');*/
    //  open and close nav
    $('#navbar-toggle').click(function() {
      $('nav ul').slideToggle();
    });


    // Hamburger toggle
    $('#navbar-toggle').on('click', function() {
      this.classList.toggle('active');
    });


    // If a link has a dropdown, add sub menu toggle.
    $('nav ul li a:not(:only-child)').click(function(e) {
      $(this).siblings('.navbar-dropdown').slideToggle("medium");

      // Close dropdown when select another dropdown
      $('.navbar-dropdown').not($(this).siblings()).hide("medium");
      e.stopPropagation();
    });


    // Click outside the dropdown will remove the dropdown class
    $('html').click(function() {
      $('.navbar-dropdown').hide();
    });
  });
});
