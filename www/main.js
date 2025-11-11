$(document).ready(function () {
  $('.text').textillate({
    loop: true,               
    minDisplayTime: 1500,    
    in: {
      effect: 'bounceIn',     
      sync: true
    },
    out: {
      effect: 'bounceOut',    
      sync: true
    },
  });
});
