'use strict'
console.log("JavaScript подключен успешно! \nJavaScript connected successfully!")

/*menu*/
  const menuBtn = document.getElementById('menuAside')
  const asideMenu = document.querySelector('aside')

  menuBtn.addEventListener('click', function(event) {
    asideMenu.classList.toggle('active');
    event.stopPropagation();
  });

  document.addEventListener('click', function(event) {
    if (!asideMenu.contains(event.target) && event.target !== menuBtn) {
      asideMenu.classList.remove('active');
    }
  });
/*last_events*/
  let newsTN1_import
  let newsTN2_import
  let newsTN3_import
  let newsTN4_import
  let newsPN1_import
  let newsPN2_import
  let newsPN3_import
  let newsPN4_import

  const TN1_insert = document.getElementById(newsTN1_import)
  TN1_insert.textContent = "Example"
  const TN2_insert = document.getElementById(newsTN2_import)
  TN2_insert.textContent = "eXample"
  const TN3_insert = document.getElementById(newsTN3_import)
  TN3_insert.textContent = "exAmple"
  const TN4_insert = document.getElementById(newsTN4_import)
  TN4_insert.textContent = "exaMple"
  const PN1_insert = document.getElementById(newsPN1_import)
  PN1_insert.textContent = "Example"
  const PN2_insert = document.getElementById(newsPN2_import)
  PN2_insert.textContent = "eXample"
  const PN3_insert = document.getElementById(newsPN3_import)
  PN3_insert.textContent = "exAmple"
  const PN4_insert = document.getElementById(newsPN4_import)
  PN4_insert.textContent = "exaMple"

