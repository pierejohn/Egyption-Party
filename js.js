


$('#navIcon').click(function (e) { 
   
   let isMobile = window.innerWidth < 992; // breakpoint

  let openWidth = isMobile ? "30" : "15";
  
  
   if($('#nav').width()==0)
   {
      $('#nav').css('width', `${openWidth}%`).css('transition', '0.5s'); 
   $('.layoutRed').css('margin-left', `${openWidth}%`).css('transition', '0.5s'); 

   }else
   {
   $('.layoutRed').css('margin-left', 0).css('transition', '0.5s'); 
   $('#nav').css('width', 0).css('transition', '0.5s'); 

   }
 
});

$('#closeNav').click(function () { 
   $('#nav').css('width', 0).css('transition', '0.5s'); 
   $('.layoutRed').css('margin-left', 0).css('transition', '0.5s'); 

});


$('.signer').click(function (e) { 
console.log(`#${this.id}Text`);
console.log($('.signer').next('.signText').not(`#${this.id}Text`).slideUp(1000));
$(`#${this.id}Text`).slideToggle(1000)
});

var date=new Date
let targetTime = new Date()
targetTime.setDate(targetTime.getDate() + 8)
targetTime.setHours(17, 0, 0, 0)
let diff


setInterval(() => {

date=new Date
diff=targetTime-date
let totalSeconds = Math.floor(diff / 1000)

let days=Math.floor(totalSeconds / (3600 * 24))
let hours=Math.floor((totalSeconds % (3600 * 24)) / 3600)
let minuts=Math.floor((totalSeconds % 3600) / 60)
let secounds=totalSeconds % 60
changeTime(days,hours,minuts,secounds)




}, 1000);



function changeTime(days,hours,minuts,secounds)
{
$('#days').html(`${days} D`)
$('#hours').html(`${++hours} h`)
$('#minuts').html(`${minuts} m`)
$('#secounds').html(`${secounds} s`)
}


$('#textArea').keyup(function () { 
  let txtLenght= Array.from(this.value).length
console.log(txtLenght);
changeChrecterNumber(txtLenght)
   
});

function changeChrecterNumber(txtLenght)
{
   let remian=100-txtLenght
   if(remian<=0)
   {
   $('#remainChar').html('sorry you exedit the limit')

   }else{
   $('#remainChar').html(remian)

   }
}