const book = document.getElementById('book');
const fontSizes = document.querySelectorAll('.font-size');
const textColors = document.querySelectorAll('[data-text-color]');
const bgColors = document.querySelectorAll('[data-bg-color]');

function setActive(items, activeItem, activeClass) {
  items.forEach((item) => item.classList.remove(activeClass));
  activeItem.classList.add(activeClass);
}

fontSizes.forEach((fontSize) => {
  fontSize.addEventListener('click', (event) => {
    event.preventDefault();

    setActive(fontSizes, fontSize, 'font-size_active');
    book.classList.remove('book_fs-small', 'book_fs-big');

    if (fontSize.dataset.size) {
      book.classList.add(`book_fs-${fontSize.dataset.size}`);
    }
  });
});

textColors.forEach((color) => {
  color.addEventListener('click', (event) => {
    event.preventDefault();

    setActive(textColors, color, 'color_active');
    book.classList.remove('book_color-black', 'book_color-gray', 'book_color-whitesmoke');
    book.classList.add(`book_color-${color.dataset.textColor}`);
  });
});

bgColors.forEach((color) => {
  color.addEventListener('click', (event) => {
    event.preventDefault();

    setActive(bgColors, color, 'color_active');
    book.classList.remove('book_bg-black', 'book_bg-gray', 'book_bg-white');
    book.classList.add(`book_bg-${color.dataset.bgColor}`);
  });
});
