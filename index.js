document.addEventListener("DOMContentLoaded", () => {

  // ---------- اسلایدر تصاویر اصلی ----------
    const slides = document.querySelector('.custom-slides');
  const dots = document.querySelectorAll('.custom-dot');
  const totalSlides = slides.children.length;
  let slideIndex = 0;

  function showSlide(index) {
    slides.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    slideIndex = index;
  }

  function currentSlide(index) {
    showSlide(index);
  }

  function autoSlide() {
    slideIndex = (slideIndex + 1) % totalSlides;
    showSlide(slideIndex);
  }

  setInterval(autoSlide, 3000);

  // ---------- منو و زیرمنو ----------
  const homeMenu = document.querySelector('.main-menu.no-submenu');
if(homeMenu){
  const contentHTML = homeMenu.getAttribute('data-content');
  document.getElementById('main-content').innerHTML = contentHTML;
  // اگر بخواهید کلاس فعال هم به خانه بدهید:
  homeMenu.parentElement.classList.add('active');
}
 const menu = document.getElementById('menu');
const mainContent = document.getElementById('main-content');

menu.querySelectorAll('li > a.main-menu').forEach(menuItem => {
  menuItem.addEventListener('click', (e) => {
    e.preventDefault();
    const parentLi = menuItem.parentElement;
    const toggleIcon = menuItem.querySelector('.toggle-icon');
    const isActive = parentLi.classList.contains('active');

    if(menuItem.classList.contains('no-submenu')) {
      menu.querySelectorAll('li').forEach(li => li.classList.remove('active'));
      menu.querySelectorAll('.submenu-item').forEach(sub => sub.classList.remove('active-submenu'));
      menu.querySelectorAll('.toggle-icon').forEach(icon => icon.textContent = '+'); // ریست همه به +
      parentLi.classList.add('active');
      mainContent.innerHTML = `<p>${menuItem.getAttribute('data-content')}</p>`;
      return;
    }

    if(isActive) {
      parentLi.classList.remove('active');
      if (toggleIcon) toggleIcon.textContent = '+'; // وقتی بسته شد دوباره +
    } else {
      menu.querySelectorAll('li').forEach(li => li.classList.remove('active'));
      menu.querySelectorAll('.submenu-item').forEach(sub => sub.classList.remove('active-submenu'));
      menu.querySelectorAll('.toggle-icon').forEach(icon => icon.textContent = '+'); // همه رو +
      parentLi.classList.add('active');
      if (toggleIcon) toggleIcon.textContent = '−'; // وقتی باز شد −
    }

    mainContent.innerHTML = '<p>لطفاً یک زیرمنو را انتخاب کنید.</p>';
  });
});

menu.querySelectorAll('.submenu-item').forEach(subItem => {
  subItem.addEventListener('click', (e) => {
    e.preventDefault();
    menu.querySelectorAll('.submenu-item').forEach(sub => sub.classList.remove('active-submenu'));
    subItem.classList.add('active-submenu');
    const parentLi = subItem.closest('li').parentElement.parentElement;
    menu.querySelectorAll('li').forEach(li => li.classList.remove('active'));
    menu.querySelectorAll('.toggle-icon').forEach(icon => icon.textContent = '+'); // همه رو +
    parentLi.classList.add('active');
    const toggleIcon = parentLi.querySelector('.toggle-icon');
    if (toggleIcon) toggleIcon.textContent = '−'; // علامت منفی برای والد فعال
    mainContent.innerHTML = `<p>${subItem.getAttribute('data-content')}</p>`;
  });
});


  // ---------- گالری پیشرفته ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("closeBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let galleryImages = [];
  let currentIndex = 0;

  document.querySelectorAll('.view-box').forEach(box=>{
    box.addEventListener('click', ()=>{
      galleryImages = JSON.parse(box.getAttribute('data-images'));
      currentIndex = 0;
      lightboxImg.src = galleryImages[currentIndex];
      lightbox.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', ()=> lightbox.style.display='none');
  prevBtn.addEventListener('click', ()=>{
    currentIndex = (currentIndex-1 + galleryImages.length) % galleryImages.length;
    lightboxImg.src = galleryImages[currentIndex];
  });
  nextBtn.addEventListener('click', ()=>{
    currentIndex = (currentIndex+1) % galleryImages.length;
    lightboxImg.src = galleryImages[currentIndex];
  });
  lightbox.addEventListener('click', e=>{
    if(e.target===lightbox) lightbox.style.display='none';
  });
  document.addEventListener('keydown', e=>{
    if(lightbox.style.display==='flex'){
      if(e.key==='ArrowRight') nextBtn.click();
      if(e.key==='ArrowLeft') prevBtn.click();
      if(e.key==='Escape') closeBtn.click();
    }
  });

  // ---------- اسلایدر ویدیو ----------
  const videos = document.querySelectorAll(".video-slider video");
  const videoDotsContainer = document.querySelector(".video-dots");
  let videoIndex = 0;
  const totalVideos = videos.length;

  // دایره‌های بدون شماره
  for(let i=0; i<totalVideos; i++){
    const dot = document.createElement("button");
    if(i===0) dot.classList.add("active");
    dot.addEventListener("click", ()=> showVideo(i));
    videoDotsContainer.appendChild(dot);
  }

  const videoDots = videoDotsContainer.querySelectorAll('button');

  function showVideo(index){
    if(index<0) index = totalVideos-1;
    if(index>=totalVideos) index = 0;

    videos.forEach((v,i)=>{
      if(i===index){
        v.classList.add("active");
        v.play();
      } else {
        v.classList.remove("active");
        v.pause();
        v.currentTime=0;
      }
    });

    videoDots.forEach(d=>d.classList.remove("active"));
    videoDots[index].classList.add("active");
    videoIndex=index;
  }

  setInterval(()=> showVideo(videoIndex+1),10000);

  // ---------- اسلایدر ad-wrapper ----------
  document.querySelectorAll('.ad-wrapper').forEach(wrapper => {
    const track = wrapper.querySelector('.ad-track');
    const images = wrapper.querySelectorAll('img');
    const buttonsContainer = wrapper.querySelector('.ad-buttons');

    let index = 0;

    // دکمه‌ها بدون شماره
    images.forEach((_, i) => {
      const btn = document.createElement('button');
      if (i === 0) btn.classList.add('active');
      btn.addEventListener('click', () => {
        index = i;
        updateSlider();
      });
      buttonsContainer.appendChild(btn);
    });

    const buttons = buttonsContainer.querySelectorAll('button');

    function updateSlider() {
      track.style.transform = `translateX(-${index * 100}%)`;
      buttons.forEach(btn => btn.classList.remove('active'));
      buttons[index].classList.add('active');
    }

    setInterval(() => {
      index = (index + 1) % images.length;
      updateSlider();
    }, 5000);
  });

});
 const videos = [
      "videos/story1.mp4",
      "videos/story2.mp4",
      "videos/story3.mp4",
      "videos/story4.mp4",
      "videos/story5.mp4",
       "videos/story6.mp4",
       "videos/story7.mp4",
       "videos/story8.mp4",
       "videos/story9.mp4",

    ];

    const stories = document.querySelectorAll('.story');
    const modal = document.getElementById('videoModal');
    const video = document.getElementById('storyVideo');
    const closeBtn = document.getElementById('closeBtn');
    const progressBar = document.getElementById('progressBar');

    let currentIndex = 0;
    let progressIntervals = [];

    // ساخت نوار پیشرفت برای هر استوری
    function createProgressBars() {
      progressBar.innerHTML = '';
      videos.forEach(() => {
        const bar = document.createElement('div');
        bar.classList.add('bar');
        const fill = document.createElement('div');
        fill.classList.add('bar-fill');
        bar.appendChild(fill);
        progressBar.appendChild(bar);
      });
    }

    // شروع پخش استوری
    function playStory(index) {
      if (index >= videos.length) {
        closeModal();
        return;
      }
      currentIndex = index;
      video.src = videos[index];
      video.play();

      resetProgressBars();
      startProgress(index);

      modal.style.display = 'flex';
    }

    // شروع پر شدن نوار پیشرفت
    function startProgress(index) {
      const fills = document.querySelectorAll('.bar-fill');
      fills[index].style.transitionDuration = `${video.duration || 5}s`;
      fills[index].style.width = '100%';
    }

    // پاک کردن نوارها
    function resetProgressBars() {
      document.querySelectorAll('.bar-fill').forEach(fill => {
        fill.style.width = '0';
        fill.style.transitionDuration = '0s';
      });
    }

    // بستن استوری
    function closeModal() {
      modal.style.display = 'none';
      video.pause();
      video.currentTime = 0;
    }

    // رویدادها
    stories.forEach(story => {
      story.addEventListener('click', e => {
        const index = parseInt(story.getAttribute('data-index'));
        createProgressBars();
        playStory(index);
      });
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });

    // وقتی ویدیو تموم شد → برو به بعدی
    video.addEventListener('ended', () => {
      playStory(currentIndex + 1);
    });
