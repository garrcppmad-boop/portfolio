// ===================================================
// 動きを付けるためのJavaScript
// （// から右は「コメント」。メモ書きなので、動きには関係ない）
// ===================================================


// ===== 【動き：ヘッダーの固定】スクロールしたらヘッダーに影を付ける =====

const header = document.querySelector('.header'); // class="header" の部品をさがして、header という入れ物に入れる

window.addEventListener('scroll', function () {   // 画面がスクロールされるたびに、{ } の中を動かす
  if (window.scrollY > 0) {                       // もし、少しでも下にスクロールされていたら
    header.classList.add('is-scrolled');          // is-scrolled を付ける（CSSで影が付く）
  } else {                                        // 一番上にいるときは
    header.classList.remove('is-scrolled');       // is-scrolled を外す（影が消える）
  }
});


// ===== 【動き：ふわっと表示】画面に入った部品を、ふわっと表示する =====

const fadeItems = document.querySelectorAll('.fadein'); // class="fadein" が付いた部品を、ぜんぶさがして入れる

const observer = new IntersectionObserver(function (entries) { // 「部品が画面に入ったか」を見はってくれる係
  entries.forEach(function (entry) {              // 見はっている部品を、1つずつ調べる
    if (entry.isIntersecting) {                   // もし、その部品が画面に入っていたら
      entry.target.classList.add('is-show');      // is-show を足す（CSSで表示される）
      observer.unobserve(entry.target);           // 1回表示したら、もう見はるのをやめる
    }
  });
}, {
  threshold: 0.1                                  // 部品の10%が画面に入ったら「入った」とする
});

fadeItems.forEach(function (item) {               // fadein の部品を1つずつ
  observer.observe(item);                         // 見はり係に「この部品を見はって」とたのむ
});


// ===== 【動き：スマホのメニュー】三本線のボタンで、メニューを開け閉めする =====

const hamburger = document.querySelector('.hamburger'); // 三本線のボタンをさがして入れる
const navLinks = document.querySelectorAll('.nav a');   // メニューの中のリンクを、ぜんぶさがして入れる

hamburger.addEventListener('click', function () {      // 三本線のボタンが押されたら
  header.classList.toggle('is-open');                  // is-open を「なければ付ける・あれば外す」（CSSでメニューが開く／閉じる）

  const isOpen = header.classList.contains('is-open'); // 今 is-open が付いているか調べる（true か false）
  hamburger.setAttribute('aria-expanded', isOpen);     // 開いていれば "true"、閉じていれば "false" に書きかえる
  hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く'); // 読み上げの文も開け閉めに合わせる
});

navLinks.forEach(function (link) {                     // メニューの中のリンクを、1つずつ
  link.addEventListener('click', function () {         // そのリンクが押されたら
    header.classList.remove('is-open');                // メニューを閉じる（移動しながら閉じるので、じゃまにならない）
    hamburger.setAttribute('aria-expanded', 'false');  // 「閉じています」という印にもどす
    hamburger.setAttribute('aria-label', 'メニューを開く'); // 読み上げも「開く」にもどす
  });
});
