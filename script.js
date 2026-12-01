// Classy Business interactive enhancements for Modules 11–13.
(function(){
  const styleButton = document.getElementById('recommend-style');
  const resetButton = document.getElementById('reset-style');
  const styleResult = document.getElementById('style-result');
  const featureStatus = document.getElementById('feature-status');
  const outfitIdeas = [
    'Try a navy blazer, ivory blouse, tailored trousers, and classic loafers for a polished foundation.',
    'Pair a soft knit with wide-leg trousers and comfortable structured shoes for a classroom-ready look.',
    'Build a monochrome outfit, add one tailored layer, and finish with a structured tote for a modern workday.',
    'Choose a simple sheath dress, light cardigan, and understated jewelry for an easy one-piece outfit.'
  ];
  let ideaIndex = 0;
  function showStyleIdea(){
    if(!styleResult){ return; }
    const suggestion = outfitIdeas[ideaIndex % outfitIdeas.length];
    styleResult.textContent = suggestion;
    styleResult.classList.add('focus-feedback');
    styleResult.style.backgroundColor = '#e8ded0';
    ideaIndex += 1;
    if(ideaIndex >= outfitIdeas.length){ ideaIndex = 0; }
  }
  if(styleButton){ styleButton.addEventListener('click', showStyleIdea); }
  if(resetButton){ resetButton.addEventListener('click', function(){
    if(styleResult){ styleResult.textContent = 'Your outfit suggestion will appear here.'; styleResult.style.backgroundColor = ''; styleResult.classList.remove('focus-feedback'); }
    ideaIndex = 0;
  }); }
  if(featureStatus){
    if(window.CSS && CSS.supports('display','grid')){ featureStatus.textContent = 'Your browser supports CSS Grid. The responsive layout is ready.'; }
    else { featureStatus.textContent = 'A simpler layout is available for this browser.'; }
  }
  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if(contactForm && feedback){
    contactForm.addEventListener('submit', function(){
      const selected = contactForm.querySelectorAll('input[name="interest"]:checked').length;
      if(selected > 0){ feedback.textContent = 'Thank you! Your interests are selected. Your email app will open if configured.'; }
      else { feedback.textContent = 'Thanks for your message. Your email app will open if configured.'; }
    });
  }
})();
