import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import './FlowingMenu.css';

// Adapted from the React Bits component supplied by the user.
export default function FlowingMenu({items=[],speed=15,textColor='#f0ebdf',bgColor='#151515',marqueeBgColor='#ff6a3d',marqueeTextColor='#151515',borderColor='#363634'}) {
  return <div className="flowing-menu menu-wrap" style={{backgroundColor:bgColor}}><div className="menu">{items.map(item=><MenuItem key={item.id} {...item} speed={speed} textColor={textColor} marqueeBgColor={marqueeBgColor} marqueeTextColor={marqueeTextColor} borderColor={borderColor}/>)}</div></div>;
}

function MenuItem({id,link,text,image,skills,number,speed,textColor,marqueeBgColor,marqueeTextColor,borderColor}) {
  const itemRef=useRef(null),marqueeRef=useRef(null),innerRef=useRef(null),animationRef=useRef(null),transitionRef=useRef(null),reduceRef=useRef(false);
  const [repetitions,setRepetitions]=useState(4);
  useEffect(()=>{
    const measure=()=>{
      const width=innerRef.current?.querySelector('.marquee__part')?.offsetWidth;
      if(width) setRepetitions(Math.max(4,Math.ceil(itemRef.current.clientWidth/width)+2));
    };
    let alive=true;
    const observer=new ResizeObserver(measure);
    observer.observe(itemRef.current);
    measure();
    document.fonts.ready.then(()=>{if(alive) measure();});
    return ()=>{alive=false;observer.disconnect();};
  },[text,image]);
  useEffect(()=>{
    const media=gsap.matchMedia();
    media.add({reduce:'(prefers-reduced-motion: reduce)',normal:'(prefers-reduced-motion: no-preference)'},context=>{
      reduceRef.current=context.conditions.reduce;
      const width=innerRef.current.querySelector('.marquee__part').offsetWidth;
      gsap.set(innerRef.current,{x:0});
      if(width&&!context.conditions.reduce) animationRef.current=gsap.to(innerRef.current,{x:-width,duration:speed,ease:'none',repeat:-1,paused:true});
      return ()=>{animationRef.current?.kill();animationRef.current=null;transitionRef.current?.kill();};
    });
    return ()=>media.revert();
  },[text,image,repetitions,speed]);
  const animate=(event,enter)=>{
    const rect=event.currentTarget.getBoundingClientRect();
    const direction=event.clientY && event.clientY-rect.top>rect.height/2?1:-1;
    transitionRef.current?.kill();
    gsap.killTweensOf([marqueeRef.current,innerRef.current],'y');
    const timeline=gsap.timeline({defaults:{duration:reduceRef.current?0:0.8,ease:'power3.out'}});
    transitionRef.current=timeline;
    if(enter){
      if(!itemRef.current.dataset.flowStarted){
        gsap.set(marqueeRef.current,{y:`${direction*101}%`});
        gsap.set(innerRef.current,{y:`${-direction*101}%`});
        itemRef.current.dataset.flowStarted='true';
      }
      timeline.to([marqueeRef.current,innerRef.current],{y:'0%'},0);
      animationRef.current?.play();
    }else{
      timeline.to(marqueeRef.current,{y:`${direction*101}%`},0).to(innerRef.current,{y:`${-direction*101}%`},0);
      animationRef.current?.pause();
    }
  };
  return <article id={id} className="menu__item" ref={itemRef} style={{borderColor}}>
    <div className="flowing-menu__heading">
      <a className="menu__item-link" href={link} style={{color:textColor}} onPointerEnter={e=>animate(e,true)} onPointerLeave={e=>animate(e,false)} onFocus={e=>animate(e,true)} onBlur={e=>animate(e,false)}><span className="flowing-menu__number">{number}</span><h3>{text}</h3><span className="flowing-menu__arrow" aria-hidden="true">↗</span></a>
      <div className="marquee" ref={marqueeRef} aria-hidden="true" style={{backgroundColor:marqueeBgColor}}><div className="marquee__inner-wrap"><div className="marquee__inner" ref={innerRef}>{Array.from({length:repetitions},(_,i)=><div className="marquee__part" key={i} style={{color:marqueeTextColor}}><span>{text}</span><div className="marquee__img" style={{backgroundImage:`url("${image}")`}}/></div>)}</div></div></div>
    </div>
    <ul className="skills-text-list flowing-menu__skills">{skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
  </article>;
}
