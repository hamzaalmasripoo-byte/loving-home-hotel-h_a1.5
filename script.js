function showBookingForm(room='Standard Dog Room'){
  window.location.href='Booking.html?room='+encodeURIComponent(room);
}

function submitBooking(e){
  e.preventDefault();
  const name=document.getElementById('name').value;
  const dogName=document.getElementById('dogName').value;
  const roomType=document.getElementById('roomType').value;
  const nights=parseInt(document.getElementById('nights').value);
  let pricePerNight;
  switch(roomType){
    case 'Luxury Dog Suite': pricePerNight=100; break;
    case 'Deluxe Dog Room': pricePerNight=75; break;
    default: pricePerNight=50;
  }
  const total=pricePerNight*nights;
  document.getElementById('bookingResult').innerText=`تم الحجز بنجاح ${name} و ${dogName}. السعر الإجمالي: $${total}`;
  document.getElementById('bookingForm').reset();
}

function submitContact(e){
  e.preventDefault();
  const name=document.getElementById('contactName').value;
  document.getElementById('contactResult').innerText=`شكراً ${name}، تم إرسال رسالتك بنجاح!`;
  e.target.reset();
}

// Mobile Menu Toggle + Active Nav Link
document.addEventListener('DOMContentLoaded',function(){
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.menu');
  
  // Set active link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'indx.html';
  const links = menu.querySelectorAll('a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
    // Prevent navigation if already on current page
    link.addEventListener('click', function(e) {
      if (href === currentPage) {
        e.preventDefault();
        window.scrollTo({top: 0, behavior: 'smooth'});
        console.log('Already on home page - scrolled to top');
      }
      // Close mobile menu
      if (menu.classList.contains('active')) {
        menu.classList.remove('active');
      }
    });
  });
  
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      menu.classList.toggle('active');
    });
  }
});

