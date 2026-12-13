
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");

    const titles = ('YOU CAN DO IT, GORGEOUS').split('')
    const titleElement = document.getElementById('title');
    let index = 0;

    function appendTitle() {
      if (index < titles.length) {
        titleElement.textContent += titles[index];
        index++;
        setTimeout(appendTitle, 180);
      } else {
        titleElement.classList.add('is-complete');
      }
    }

    appendTitle();

    clearTimeout(c);
  }, 1000);
};
