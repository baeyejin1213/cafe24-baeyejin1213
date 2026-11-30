(function(){
var CONFIG = {
  targetProducts: [12994, 12995, 13023, 13024],
  externalUrls: {
    12994: 'https://www.epost.go.kr/',
    12995: 'https://www.epost.go.kr/',
    13023: 'https://www.epost.go.kr/',
    13024: 'https://www.epost.go.kr/'
  }
};
var pno = (typeof iProductNo !== 'undefined') ? iProductNo : parseInt(new URLSearchParams(location.search).get('product_no'));
if (!pno || CONFIG.targetProducts.indexOf(pno) === -1) return;
var url = CONFIG.externalUrls[pno];
var allLinks = document.querySelectorAll('a.btnSubmit.sizeL');
allLinks.forEach(function(btn) {
  if (btn.offsetParent !== null && btn.getAttribute('onclick') && btn.getAttribute('onclick').indexOf('product_submit') > -1) {
    btn.removeAttribute('onclick');
    btn.setAttribute('href', 'javascript:void(0)');
    btn.textContent = 'BUY';
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      window.open(url, '_blank');
    });
  }
});
})();