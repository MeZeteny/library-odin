const myLibrary = [];

class Book {
    constructor(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
  }

  info() {
      return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not yet read"}`;
    };

}
  
function addBookToLibrary(title, author, pages, read, id) {
  myLibrary.push(new Book(title, author, pages, read, id));
}


let i = 0;
  
function displayBook() {

  const container = document.querySelector(".container");

  let index = myLibrary.length - 1;
  let currentBook = myLibrary[index];

  if (myLibrary.length === 0) return;

  const newBook = document.createElement("div");
  container.appendChild(newBook);
  newBook.setAttribute("data-index", index);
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

  const deleteBtn = document.createElement("button");
  newBook.appendChild(deleteBtn);
  deleteBtn.setAttribute("class", "deleteBtn");
  deleteBtn.innerHTML = "Delete book";

  author.textContent = currentBook.author;
  bookTitle.textContent = currentBook.title;
  bookPages.textContent = currentBook.pages + " pages";
  readCheck.checked = currentBook.read;

  deleteBtn.addEventListener("click", () => {
    deleteBook(index);
  });
}

function deleteBook(index) {
  myLibrary.splice(index, 1);
  
  const container = document.querySelector(".container");
  const bookToRemove = document.querySelector(`[data-index="${index}"]`);
  if (bookToRemove) {
    container.removeChild(bookToRemove);
  }

  document.querySelectorAll(".card").forEach((book, newIndex) => {
    book.setAttribute("data-index", newIndex);
    book.querySelector(".deleteBtn").onclick = () => deleteBook(newIndex);
  });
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
      addBookToLibrary(addTitle.value, addAuthor.value, pagesRead.value, haveRead.checked, i);
      displayBook();
      i++;
    });

  });

  
  
  
  