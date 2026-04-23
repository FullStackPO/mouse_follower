let mouse = document.querySelector('.mouse-follower');
let texts = document.querySelector('.hover-text');

addEventListener('mousemove', (e) => {
    mouse.style.left = e.clientX + 'px';
    mouse.style.top = e.clientY + 'px';
})

texts.addEventListener('mouseenter',()=>{
    mouse.style.height = '85px';
    mouse.style.width = '85px';
})

texts.addEventListener('mouseleave',()=>{
    mouse.style.height = '30px';
    mouse.style.width = '30px';
})
