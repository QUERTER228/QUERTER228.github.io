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
  let newsTN1_import = "1"
  let newsTN2_import = "2"
  let newsTN3_import = "3"
  let newsTN4_import = "4"
  let newsPN1_import = "1t"
  let newsPN2_import = "2t"
  let newsPN3_import = "3t"
  let newsPN4_import = "4t"

  const TN1_insert = document.getElementById("newsTN1")
  TN1_insert.textContent = newsTN1_import
  const TN2_insert = document.getElementById("newsTN2")
  TN2_insert.textContent = newsTN2_import
  const TN3_insert = document.getElementById("newsTN3")
  TN3_insert.textContent = newsTN3_import
  const TN4_insert = document.getElementById("newsTN4")
  TN4_insert.textContent = newsTN4_import
  const PN1_insert = document.getElementById("newsPN1")
  PN1_insert.textContent = newsPN1_import
  const PN2_insert = document.getElementById("newsPN2")
  PN2_insert.textContent = newsPN2_import
  const PN3_insert = document.getElementById("newsPN3")
  PN3_insert.textContent = newsPN3_import
  const PN4_insert = document.getElementById("newsPN4")
  PN4_insert.textContent = newsPN4_import