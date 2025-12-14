function showPage(pageId){
  document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));
  document.getElementById(pageId).classList.remove('hidden');
}

showPage('home');

document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  const name=nameInput=document.getElementById('name').value;
  const email=document.getElementById('email').value;
  const msg=document.getElementById('message').value;
  const out=document.getElementById('formMsg');

  if(name===''||email===''||msg===''){
    out.textContent='Please complete all fields.';
    out.style.color='red';
  }else{
    out.textContent='Message sent successfully!';
    out.style.color='green';
    this.reset();
  }
});

