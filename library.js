const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
      return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not yet read"}`;
    };
  }

  
function addBookToLibrary(title, author, pages, read) {
  myLibrary.push(new Book(title, author, pages, read));
}


let i = 0;

  
function displayBook(i) {

  const container = document.querySelector(".container");

  let currentBook = myLibrary[i];

  const newBook = document.createElement("div");
  container.appendChild(newBook);
  newBook.setAttribute("class", "card");

  const author = document.createElement("div");
  newBook.appendChild(author);
  author.setAttribute("class", "author");

  const bookTitle = document.createElement("div");
  newBook.appendChild(bookTitle);
  bookTitle.setAttribute("class", "title");

  const bookPages = document.createElement("div");
  newBook.appendChild(bookPages);
  bookPages.setAttribute("class", "pages");

  const readCheck = document.createElement("input");
  newBook.appendChild(readCheck);
  readCheck.setAttribute("type", "checkbox");

  author.textContent = currentBook.author;
  bookTitle.textContent = currentBook.title;
  bookPages.textContent = currentBook.pages + " pages";
  readCheck.checked = currentBook.read;
}

  
  
  document.addEventListener("DOMContentLoaded", () => {
    
    const addModal = document.querySelector(".appendBook");

    const addAuthor = document.querySelector("#author");
    const addTitle = document.querySelector("#title");
    const pagesRead = document.querySelector("#pages");
    const haveRead = document.querySelector("#read");

    const addBtn = document.querySelector(".add");
    const submitBtn = document.querySelector("#confirmBtn");

    addBtn.addEventListener("click", () => {
      addModal.showModal();
    });

    submitBtn.addEventListener("click", (event) => {
      event.preventDefault();
      addModal.close(addAuthor.value, addTitle.value, pagesRead.value, haveRead.value);
      addBookToLibrary(addTitle.value, addAuthor.value, pagesRead.value, haveRead.checked);
      displayBook(i);
      i++;
    });


  });

  
  
  
  