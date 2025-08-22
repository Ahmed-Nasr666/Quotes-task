var min = 0;
var max = 5;
var arrlist = ["“Be yourself; everyone else is already taken.” <br><br> ― Oscar Wilde" , "“So many books, so little time.”<br><br> ― Frank Zappa" , "“You only live once, but if you do it right, once is enough.”<br><br>― Mae West" , "“Be the change that you wish to see in the world.”<br><br>― Mahatma Gandhi" , "“If you tell the truth, you dont have to remember anything.”<br><br>― Mark Twain"]
     var arrit=[];
     
function Addquote(){
    var rondomnum = Math.floor(Math.random() * max) +min;

    arrit.push(rondomnum);
    console.log(arrit);
        
        if(arrit.length ==1){
            document.getElementById('quote').innerHTML=arrlist[rondomnum];
        }
        if(arrit.length > 1){
            if(arrit[arrit.length-2] != rondomnum){
            document.getElementById('quote').innerHTML=arrlist[rondomnum];
        }
        else if (arrit[arrit.length-2] == rondomnum){
            var rondomnum2 = Math.floor(Math.random() * max) + min;
            while(rondomnum == rondomnum2){
                rondomnum2 = Math.floor(Math.random() * max) + min;
            }
            console.log(rondomnum2)
            document.getElementById('quote').innerHTML=arrlist[rondomnum2];
            }

        }
     }

     //Without Bonus
    // if(rondomnum ==1){
    //     document.getElementById('quote').innerHTML='“Be yourself; everyone else is already taken.” <br><br> ― Oscar Wilde'
    // }
    // else if(rondomnum ==2){
    //     document.getElementById('quote').innerHTML='“So many books, so little time.”<br><br> ― Frank Zappa'
    // }
    // else if(rondomnum ==3){
    //     document.getElementById('quote').innerHTML='“You only live once, but if you do it right, once is enough.”<br><br>― Mae West'
    // }
    // else if(rondomnum ==4){
    //     document.getElementById('quote').innerHTML='“Be the change that you wish to see in the world.”<br><br>― Mahatma Gandhi'
    // }
    // else if(rondomnum ==5){
    //     document.getElementById('quote').innerHTML='“If you tell the truth, you dont have to remember anything.”<br><br>― Mark Twain'
    // }

    //without Bonus 
    // document.getElementById('quote').innerHTML=arrlist[rondomnum2];