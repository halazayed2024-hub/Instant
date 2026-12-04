// // // data type
// // Array ==> قيمه متغير بقدر اخزن فيه اكتر من 
// // varibles:
//   Type   Name   Value
//   Type: var ,let ,const
//   Name: doesnt start will number 
//   nor special charchters (only $ or _)
//   nor reserved words(كلمات محجوزه)  
//   should be unique value

//   undefined ===> known but doesnt have a value
//   not defined ===> unknown

//__________________
// Object: متغير بيكون اكبر مساحة تخزينيه وكل قيمه تحمل وصفها
 // example:
  // var person = { firstName:"lele", lastName:"sa3doon"} 
   //  console.log(person.firstName);  dotnotation
   //  console.log(person["firstName"]);  braket notation
 // var x = null; => مصطلح بقدر منه احجز مكان واقلل الوقت

//_________________
// if condition 
 // example:
//  var x = prompt("what is the price");
//   if (x>20){
//     alert("expensive");
//   } else if(x==20){
//     alert("cool");
//   }else if(x<20){
//     alert("cheap");
//   }else{
//     alert("not a number")
//   }



var sleep = prompt("How many hours did u sleep??")
if(sleep>14){
    alert("Wow, Welcome back from hibernation, bear!");
} else if(sleep==8){
    alert(" who r u? responsible adult?");
} else if(sleep < 5){
    alert("u need a caffeine with ur 1% battery percentage");
}else if(sleep < 6){
    alert("take a nap bro");
} else if(sleep < 8){
    alert("survivable, but dont talk to me before coffe");
} else if(sleep > 8){
    alert("lazy bro");
}else{
    alert("u r tired u didnt even write a number!")
}
