 let alertF = document.querySelector('.alert')
 const reset = () => {
     document.getElementById('home').scrollIntoView({
         behavior: "smooth"
     })
 }
 const redir = () => {
     alertF.style.display = 'flex'
 }
 const redirWhatsup = () => {
     window.open('https://wa.me/6289673508719?text=Halo%20Fikfer%2C%20perkenalkan%20saya%20%5BNama%5D%20dari%20%5BNama%20Perusahaan%5D.%20Saya%20melihat%20portfolio%20Anda%20dan%20tertarik%20dengan%20profil%20Anda.%20Apakah%20Anda%20bersedia%20untuk%20berdiskusi%20lebih%20lanjut%20mengenai%20peluang%20kerja%20sama%3F', '_blank');
 }
 const closeAlert = () => {
     alertF.style.display = 'none'
 }
 const observer = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
         if (entry.isIntersecting) {
             const el = entry.target;
             const animasi = el.dataset.animate;
             el.classList.add('animate__animated', animasi);
             el.style.opacity = '1';
             observer.unobserve(el);
         }
     });
 }, {
     threshold: 0.3
 });

 document.querySelectorAll('.reveal').forEach(el => observer.observe(el));