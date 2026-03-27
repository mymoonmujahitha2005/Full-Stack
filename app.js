const menubtn = document.querySelector('.menu-btn')
const navlink = document.querySelector('.nav-link')
var reveal  = document.querySelectorAll('.scroll')

menubtn.addEventListener('click',()=>{
    navlink.classList.toggle('mobile-menu')
})

navlink.addEventListener('click',()=>{
    navlink.classList.toggle('mobile-menu')
})

window.addEventListener('scroll',function (){
    for(i=0; i<reveal.length; i++){
        var height = this.window.innerHeight;
        var top = reveal[i].getBoundingClientRect().top;
        var point =150;

        if(top < height-point){
            reveal[i].classList.add('visible');
        }
        else{
            reveal[i].classList.remove('visible');
        }
    }
})