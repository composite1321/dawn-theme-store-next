import gsap from "gsap"
export const handleMenu = (ref:HTMLDivElement | null) =>{
    if(ref){
        if(!ref.classList.contains('--open')){
            ref.classList.remove('hidden')
            ref.classList.add('--open')
            gsap.fromTo(ref,{y:50,opacity:0,rotateY:60},{y:0,rotateY:0,opacity:1,duration:0.3})
        }else{
            gsap.fromTo(ref,{y:0,opacity:1,rotateY:0},{y:50,rotateY:60,opacity:0,duration:0.3,onComplete:()=>{
                ref.classList.add('hidden')
                ref.classList.remove('--open')
            }})
        }
    }
  }