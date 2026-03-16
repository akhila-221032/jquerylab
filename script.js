$(document).ready(function(){

// SELECTORS
$("#runSelectors").click(function(){

$("p").css("color","red"); 
$("#p1").css("background","yellow"); 
$(".para").css("font-weight","bold"); 
$("p,div").css("border","1px solid black");

$("#parentDiv p").css("color","blue");
$("#parentDiv > p").css("font-size","20px");

$("p:first").css("background","pink");
$("p:last").css("background","lightgreen");
$("p:eq(1)").css("border","3px solid red");
$("p:even").css("background","#ddd");
$("p:odd").css("background","#ccc");
$("p:not(#p1)").css("font-style","italic");

$("[name]").css("border","2px solid blue");
$("[name='username']").css("background","lightyellow");
$("[name^='user']").css("color","green");
$("[name$='email']").css("font-weight","bold");
$("[name*='user']").css("padding","5px");

});

// ATTRIBUTE METHODS
$("#changeImage").click(function(){
$("#img1").attr("src","https://via.placeholder.com/200");
});

$("#removeSrc").click(function(){
$("#img1").removeAttr("src");
});

$("#getValue").click(function(){
alert($("#inputText").val());
});

$("#disableCheck").click(function(){
$("#checkBox").prop("disabled",true);
});

// EVENTS
$("#clickBtn").click(function(){ alert("Click event"); });
$("#dblclickBtn").dblclick(function(){ alert("Double click event"); });

$("#mouseDownBtn").mousedown(function(){ alert("Mouse down"); });
$("#mouseUpBtn").mouseup(function(){ alert("Mouse up"); });

$("#hoverText").mouseenter(function(){ $(this).css("color","blue"); });
$("#hoverText").mouseleave(function(){ $(this).css("color","black"); });

$("#hoverText").hover(
function(){ $(this).css("background","yellow"); },
function(){ $(this).css("background","white"); }
);

$("#keyboardInput").keypress(function(){ console.log("Keypress"); });
$("#keyboardInput").keydown(function(){ console.log("Keydown"); });
$("#keyboardInput").keyup(function(){ console.log("Keyup"); });

$("#formExample").submit(function(e){
e.preventDefault();
alert("Form Submitted");
});

$("#selectOption").change(function(){
alert("Option Changed");
});

$("#keyboardInput").focus(function(){
$(this).css("background","lightblue");
});

$("#keyboardInput").blur(function(){
$(this).css("background","white");
});

// ON OFF
$("#onBtn").click(function(){
$("#hoverText").on("click",function(){
alert("on() event working");
});
});

$("#offBtn").click(function(){
$("#hoverText").off("click");
});

// STYLE METHODS
$("#cssBtn").click(function(){
$("#styleText").css("color","green");
});

$("#addClassBtn").click(function(){
$("#styleText").addClass("highlight");
});

$("#removeClassBtn").click(function(){
$("#styleText").removeClass("highlight");
});

$("#toggleClassBtn").click(function(){
$("#styleText").toggleClass("highlight");
});

$("#checkClassBtn").click(function(){
alert($("#styleText").hasClass("highlight"));
});

// TRAVERSING
$("#parentBtn").click(function(){
$("#special").parent().css("background","pink");
});

$("#parentsBtn").click(function(){
$("#special").parents().css("border","2px solid red");
});

$("#childrenBtn").click(function(){
$(".parent").children().css("color","blue");
});

$("#findBtn").click(function(){
$(".grandparent").find(".child").css("font-weight","bold");
});

$("#siblingsBtn").click(function(){
$("#special").siblings().css("color","green");
});

$("#nextBtn").click(function(){
$("#special").next().css("background","yellow");
});

$("#prevBtn").click(function(){
$("#special").prev().css("background","orange");
});

$("#filterBtn").click(function(){
$(".child").first().css("color","red");
$(".child").last().css("color","purple");
$(".child").eq(1).css("background","lightblue");
});

// EFFECTS
$("#hideBtn").click(function(){ $("#box").hide(); });
$("#showBtn").click(function(){ $("#box").show(); });
$("#toggleBtn").click(function(){ $("#box").toggle(); });

$("#fadeInBtn").click(function(){ $("#box").fadeIn(); });
$("#fadeOutBtn").click(function(){ $("#box").fadeOut(); });
$("#fadeToggleBtn").click(function(){ $("#box").fadeToggle(); });
$("#fadeToBtn").click(function(){ $("#box").fadeTo(1000,0.3); });

$("#slideDownBtn").click(function(){ $("#box").slideDown(); });
$("#slideUpBtn").click(function(){ $("#box").slideUp(); });
$("#slideToggleBtn").click(function(){ $("#box").slideToggle(); });

// ANIMATION
$("#animateBtn").click(function(){

$("#box").queue(function(next){
$(this).animate({left:'250px'},1000);
next();
}).queue(function(next){
$(this).animate({opacity:0.5},1000);
next();
}).queue(function(next){
$(this).animate({height:'150px',width:'150px'},1000);
next();
});

});

$("#stopBtn").click(function(){
$("#box").stop();
});

$("#finishBtn").click(function(){
$("#box").finish();
});

$("#delayBtn").click(function(){
$("#box").delay(2000).animate({left:'0px'},1000);
});

});