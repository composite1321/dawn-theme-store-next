import gsap from "gsap";

export const animateProducts = (trigger:any) =>{
    gsap.fromTo('.product',{y:-50,opacity:0},{y:0,opacity:1,duration:0.5,stagger:0.1,scrollTrigger:{
        trigger:trigger.current,
        start:'-=200px',
        end:'0px',
    }})
}