(function(){
  var head=document.querySelector('.site-head'),btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav'),top=document.querySelector('.to-top');
  btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');});
  var phone=window.matchMedia('(max-width:767px)');
  function closeMenu(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');document.querySelectorAll('.has-drop').forEach(function(li){li.classList.remove('open');});}
  document.querySelectorAll('.has-drop>.nav-link').forEach(function(a){a.addEventListener('click',function(e){if(phone.matches||window.matchMedia('(hover:none)').matches){if(!a.parentElement.classList.contains('open')){e.preventDefault();document.querySelectorAll('.has-drop').forEach(function(li){li.classList.remove('open');});a.parentElement.classList.add('open');}}});});
  phone.addEventListener('change',closeMenu);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();if(phone.matches)btn.focus();}});
  document.addEventListener('click',function(e){if(!head.contains(e.target))closeMenu();});
  window.addEventListener('scroll',function(){var y=window.scrollY;head.classList.toggle('scrolled',y>10);top.classList.toggle('show',y>500);},{passive:true});
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});els.forEach(function(el){io.observe(el);});}else{els.forEach(function(el){el.classList.add('in');});}
  var f=document.getElementById('contact-form');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=true;
    f.querySelectorAll('.err').forEach(function(x){x.remove();});
    f.querySelectorAll('input,textarea').forEach(function(i){i.classList.remove('invalid');var v=i.value.trim(),m='';
      if(!v)m='This field is required.';else if(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))m='Please enter a valid email address.';
      if(m){ok=false;i.classList.add('invalid');var s=document.createElement('span');s.className='err';s.textContent=m;i.insertAdjacentElement('afterend',s);}});
    var msg=f.querySelector('.form-msg');
    if(ok){msg.className='form-msg ok';msg.textContent='Thank you. Your details are valid, but this form is not yet connected to an official departmental email, so your message has not been sent.';}
    else{msg.className='form-msg';msg.textContent='';}
  });}
})();
